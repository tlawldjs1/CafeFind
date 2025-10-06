import { 
  type User, 
  type InsertUser,
  type SearchLog,
  type InsertSearchLog,
  type CafeSubmission,
  type InsertCafeSubmission,
  type BusinessApplication,
  type InsertBusinessApplication,
  type AdApplication,
  type InsertAdApplication,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createSearchLog(log: InsertSearchLog): Promise<SearchLog>;
  getAllSearchLogs(): Promise<SearchLog[]>;
  
  createCafeSubmission(submission: InsertCafeSubmission): Promise<CafeSubmission>;
  getAllCafeSubmissions(): Promise<CafeSubmission[]>;
  
  createBusinessApplication(application: InsertBusinessApplication): Promise<BusinessApplication>;
  getAllBusinessApplications(): Promise<BusinessApplication[]>;
  
  createAdApplication(application: InsertAdApplication): Promise<AdApplication>;
  getAllAdApplications(): Promise<AdApplication[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private searchLogs: Map<string, SearchLog>;
  private cafeSubmissions: Map<string, CafeSubmission>;
  private businessApplications: Map<string, BusinessApplication>;
  private adApplications: Map<string, AdApplication>;

  constructor() {
    this.users = new Map();
    this.searchLogs = new Map();
    this.cafeSubmissions = new Map();
    this.businessApplications = new Map();
    this.adApplications = new Map();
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

  async createSearchLog(insertLog: InsertSearchLog): Promise<SearchLog> {
    const id = randomUUID();
    const log: SearchLog = { 
      ...insertLog,
      dong: insertLog.dong ?? null,
      id,
      createdAt: new Date(),
    };
    this.searchLogs.set(id, log);
    return log;
  }

  async getAllSearchLogs(): Promise<SearchLog[]> {
    return Array.from(this.searchLogs.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createCafeSubmission(insertSubmission: InsertCafeSubmission): Promise<CafeSubmission> {
    const id = randomUUID();
    const submission: CafeSubmission = { 
      ...insertSubmission, 
      id,
      createdAt: new Date(),
    };
    this.cafeSubmissions.set(id, submission);
    return submission;
  }

  async getAllCafeSubmissions(): Promise<CafeSubmission[]> {
    return Array.from(this.cafeSubmissions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createBusinessApplication(insertApplication: InsertBusinessApplication): Promise<BusinessApplication> {
    const id = randomUUID();
    const application: BusinessApplication = { 
      ...insertApplication, 
      id,
      createdAt: new Date(),
    };
    this.businessApplications.set(id, application);
    return application;
  }

  async getAllBusinessApplications(): Promise<BusinessApplication[]> {
    return Array.from(this.businessApplications.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createAdApplication(insertApplication: InsertAdApplication): Promise<AdApplication> {
    const id = randomUUID();
    const application: AdApplication = { 
      ...insertApplication, 
      id,
      createdAt: new Date(),
    };
    this.adApplications.set(id, application);
    return application;
  }

  async getAllAdApplications(): Promise<AdApplication[]> {
    return Array.from(this.adApplications.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

export const storage = new MemStorage();
