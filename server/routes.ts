import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTarotReadingSchema, type TarotCard, type ReadingResponse } from "@shared/schema";
import { tarotCards } from "../client/src/data/tarotCards";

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

  const httpServer = createServer(app);

  return httpServer;
}
