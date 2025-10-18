import { type User, type InsertUser, type TarotReading, type InsertTarotReading, type PixTransaction, type InsertPixTransaction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createTarotReading(reading: InsertTarotReading): Promise<TarotReading>;
  getTarotReadingsBySession(sessionId: string): Promise<TarotReading[]>;
  getAllTarotReadings(): Promise<TarotReading[]>;
  
  createPixTransaction(transaction: InsertPixTransaction): Promise<PixTransaction>;
  getPixTransactionByPushinPayId(pushinPayId: string): Promise<PixTransaction | undefined>;
  getPixTransactionBySessionId(sessionId: string): Promise<PixTransaction | undefined>;
  updatePixTransactionStatus(pushinPayId: string, status: string, paidAt?: Date): Promise<PixTransaction | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tarotReadings: Map<string, TarotReading>;
  private pixTransactions: Map<string, PixTransaction>;

  constructor() {
    this.users = new Map();
    this.tarotReadings = new Map();
    this.pixTransactions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createTarotReading(insertReading: InsertTarotReading): Promise<TarotReading> {
    const id = randomUUID();
    const reading: TarotReading = {
      ...insertReading,
      id,
      timestamp: new Date(),
    };
    this.tarotReadings.set(id, reading);
    return reading;
  }

  async getTarotReadingsBySession(sessionId: string): Promise<TarotReading[]> {
    return Array.from(this.tarotReadings.values()).filter(
      (reading) => reading.sessionId === sessionId,
    );
  }

  async getAllTarotReadings(): Promise<TarotReading[]> {
    return Array.from(this.tarotReadings.values());
  }

  async createPixTransaction(insertTransaction: InsertPixTransaction): Promise<PixTransaction> {
    const id = randomUUID();
    const transaction: PixTransaction = {
      ...insertTransaction,
      id,
      createdAt: new Date(),
      paidAt: null,
    };
    this.pixTransactions.set(id, transaction);
    return transaction;
  }

  async getPixTransactionByPushinPayId(pushinPayId: string): Promise<PixTransaction | undefined> {
    return Array.from(this.pixTransactions.values()).find(
      (tx) => tx.pushinPayId === pushinPayId,
    );
  }

  async getPixTransactionBySessionId(sessionId: string): Promise<PixTransaction | undefined> {
    return Array.from(this.pixTransactions.values()).find(
      (tx) => tx.sessionId === sessionId,
    );
  }

  async updatePixTransactionStatus(pushinPayId: string, status: string, paidAt?: Date): Promise<PixTransaction | undefined> {
    const transaction = await this.getPixTransactionByPushinPayId(pushinPayId);
    if (transaction) {
      transaction.status = status;
      if (paidAt) {
        transaction.paidAt = paidAt;
      }
      this.pixTransactions.set(transaction.id, transaction);
    }
    return transaction;
  }
}

export const storage = new MemStorage();
