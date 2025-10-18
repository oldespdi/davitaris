import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTarotReadingSchema, insertPixTransactionSchema, type TarotCard, type ReadingResponse } from "@shared/schema";
import { tarotCards } from "../client/src/data/tarotCards";

const PUSHIN_PAY_API_URL = "https://api.pushinpay.com.br/api";
const PUSHIN_PAY_TOKEN = process.env.PUSHIN_PAY_TOKEN;

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/tarot/generate-reading", async (req, res) => {
    try {
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      
      const shuffled = [...tarotCards].sort(() => Math.random() - 0.5);
      const shuffledCards = shuffled.slice(0, 5);
      
      const response: Omit<ReadingResponse, 'id' | 'timestamp'> & { sessionId: string } = {
        sessionId,
        selectedCards: [],
        shuffledCards: shuffledCards,
      };
      
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/tarot/save-reading", async (req, res) => {
    try {
      const validatedData = insertTarotReadingSchema.parse(req.body);
      
      const reading = await storage.createTarotReading(validatedData);
      
      res.json(reading);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/tarot/readings/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const readings = await storage.getTarotReadingsBySession(sessionId);
      
      res.json(readings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/tarot/cards", async (req, res) => {
    try {
      res.json(tarotCards);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/payment/create-pix", async (req, res) => {
    try {
      const { sessionId, value } = req.body;
      
      if (!PUSHIN_PAY_TOKEN) {
        throw new Error("Token do Pushin Pay não configurado");
      }

      const valueInCents = Math.round(value * 100);

      const response = await fetch(`${PUSHIN_PAY_API_URL}/pix/cashIn`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${PUSHIN_PAY_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          value: valueInCents,
          webhook_url: `${process.env.REPLIT_DEV_DOMAIN ? `https://${process.env.REPLIT_DEV_DOMAIN}` : 'http://localhost:5000'}/api/payment/webhook`,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Erro ao criar PIX: ${errorData}`);
      }

      const pixData = await response.json();

      const transaction = await storage.createPixTransaction({
        pushinPayId: pixData.id,
        sessionId,
        value: valueInCents,
        status: pixData.status,
        qrCode: pixData.qr_code,
        qrCodeBase64: pixData.qr_code_base64,
        paidAt: null,
      });

      res.json({
        id: transaction.id,
        qrCode: transaction.qrCode,
        qrCodeBase64: transaction.qrCodeBase64,
        value: value,
        status: transaction.status,
      });
    } catch (error: any) {
      console.error("Erro ao criar PIX:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/payment/check-status/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      
      const transaction = await storage.getPixTransactionBySessionId(sessionId);
      
      if (!transaction) {
        return res.status(404).json({ error: "Transação não encontrada" });
      }

      res.json({
        status: transaction.status,
        paidAt: transaction.paidAt,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/payment/webhook", async (req, res) => {
    try {
      const webhookData = req.body;
      
      console.log("Webhook recebido do Pushin Pay:", webhookData);

      const transaction = await storage.getPixTransactionByPushinPayId(webhookData.id);
      
      if (transaction) {
        await storage.updatePixTransactionStatus(
          webhookData.id,
          webhookData.status,
          webhookData.status === 'paid' ? new Date() : undefined
        );
      }

      res.status(200).json({ received: true });
    } catch (error: any) {
      console.error("Erro no webhook:", error);
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
