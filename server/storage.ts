import { type User, type InsertUser, type TarotReading, type InsertTarotReading } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createTarotReading(reading: InsertTarotReading): Promise<TarotReading>;
  getTarotReadingsBySession(sessionId: string): Promise<TarotReading[]>;
  getAllTarotReadings(): Promise<TarotReading[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tarotReadings: Map<string, TarotReading>;

  constructor() {
    this.users = new Map();
    this.tarotReadings = new Map();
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
}

export const storage = new MemStorage();
