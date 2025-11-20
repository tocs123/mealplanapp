import {
  type Supermarket,
  type Item,
  type Meal,
  type WeeklyPlan,
  type InsertSupermarket,
  type InsertItem,
  type InsertMeal,
  type InsertWeeklyPlan,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getSupermarkets(): Promise<Supermarket[]>;
  getSupermarket(id: string): Promise<Supermarket | undefined>;
  createSupermarket(supermarket: InsertSupermarket): Promise<Supermarket>;
  updateSupermarket(id: string, supermarket: Partial<InsertSupermarket>): Promise<Supermarket | undefined>;
  deleteSupermarket(id: string): Promise<void>;

  getItemsBySupermarket(supermarketId: string): Promise<Item[]>;
  getAllItems(): Promise<Item[]>;
  createItem(item: InsertItem): Promise<Item>;
  updateItem(id: string, item: Partial<InsertItem>): Promise<Item | undefined>;
  deleteItem(id: string): Promise<void>;

  getMeals(): Promise<Meal[]>;
  getMeal(id: string): Promise<Meal | undefined>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  updateMeal(id: string, meal: Partial<InsertMeal>): Promise<Meal | undefined>;
  deleteMeal(id: string): Promise<void>;

  getWeeklyPlans(): Promise<WeeklyPlan[]>;
  createWeeklyPlan(plan: InsertWeeklyPlan): Promise<WeeklyPlan>;
  deleteWeeklyPlan(id: string): Promise<void>;
  deleteWeeklyPlansByDay(day: string): Promise<void>;
  deleteWeeklyPlansByMeal(mealId: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private supermarkets: Map<string, Supermarket>;
  private items: Map<string, Item>;
  private meals: Map<string, Meal>;
  private weeklyPlans: Map<string, WeeklyPlan>;

  constructor() {
    this.supermarkets = new Map();
    this.items = new Map();
    this.meals = new Map();
    this.weeklyPlans = new Map();
  }

  async getSupermarkets(): Promise<Supermarket[]> {
    return Array.from(this.supermarkets.values());
  }

  async getSupermarket(id: string): Promise<Supermarket | undefined> {
    return this.supermarkets.get(id);
  }

  async createSupermarket(insertSupermarket: InsertSupermarket): Promise<Supermarket> {
    const id = randomUUID();
    const supermarket: Supermarket = { ...insertSupermarket, id };
    this.supermarkets.set(id, supermarket);
    return supermarket;
  }

  async updateSupermarket(id: string, data: Partial<InsertSupermarket>): Promise<Supermarket | undefined> {
    const supermarket = this.supermarkets.get(id);
    if (!supermarket) return undefined;
    const updated = { ...supermarket, ...data };
    this.supermarkets.set(id, updated);
    return updated;
  }

  async deleteSupermarket(id: string): Promise<void> {
    this.supermarkets.delete(id);
    Array.from(this.items.values())
      .filter(item => item.supermarketId === id)
      .forEach(item => this.items.delete(item.id));
  }

  async getItemsBySupermarket(supermarketId: string): Promise<Item[]> {
    return Array.from(this.items.values()).filter(
      (item) => item.supermarketId === supermarketId
    );
  }

  async getAllItems(): Promise<Item[]> {
    return Array.from(this.items.values());
  }

  async createItem(insertItem: InsertItem): Promise<Item> {
    const id = randomUUID();
    const item: Item = { ...insertItem, id };
    this.items.set(id, item);
    return item;
  }

  async updateItem(id: string, data: Partial<InsertItem>): Promise<Item | undefined> {
    const item = this.items.get(id);
    if (!item) return undefined;
    const updated = { ...item, ...data };
    this.items.set(id, updated);
    return updated;
  }

  async deleteItem(id: string): Promise<void> {
    this.items.delete(id);
  }

  async getMeals(): Promise<Meal[]> {
    return Array.from(this.meals.values());
  }

  async getMeal(id: string): Promise<Meal | undefined> {
    return this.meals.get(id);
  }

  async createMeal(insertMeal: InsertMeal): Promise<Meal> {
    const id = randomUUID();
    const meal: Meal = { 
      id,
      name: insertMeal.name,
      ingredients: insertMeal.ingredients as any
    };
    this.meals.set(id, meal);
    return meal;
  }

  async updateMeal(id: string, data: Partial<InsertMeal>): Promise<Meal | undefined> {
    const meal = this.meals.get(id);
    if (!meal) return undefined;
    const updated: Meal = { 
      ...meal, 
      ...(data.name && { name: data.name }),
      ...(data.ingredients && { ingredients: data.ingredients as any })
    };
    this.meals.set(id, updated);
    return updated;
  }

  async deleteMeal(id: string): Promise<void> {
    this.meals.delete(id);
    Array.from(this.weeklyPlans.values())
      .filter(plan => plan.mealId === id)
      .forEach(plan => this.weeklyPlans.delete(plan.id));
  }

  async getWeeklyPlans(): Promise<WeeklyPlan[]> {
    return Array.from(this.weeklyPlans.values());
  }

  async createWeeklyPlan(insertPlan: InsertWeeklyPlan): Promise<WeeklyPlan> {
    const id = randomUUID();
    const plan: WeeklyPlan = { ...insertPlan, id };
    this.weeklyPlans.set(id, plan);
    return plan;
  }

  async deleteWeeklyPlan(id: string): Promise<void> {
    this.weeklyPlans.delete(id);
  }

  async deleteWeeklyPlansByDay(day: string): Promise<void> {
    Array.from(this.weeklyPlans.values())
      .filter(plan => plan.day === day)
      .forEach(plan => this.weeklyPlans.delete(plan.id));
  }

  async deleteWeeklyPlansByMeal(mealId: string): Promise<void> {
    Array.from(this.weeklyPlans.values())
      .filter(plan => plan.mealId === mealId)
      .forEach(plan => this.weeklyPlans.delete(plan.id));
  }
}

export const storage = new MemStorage();
