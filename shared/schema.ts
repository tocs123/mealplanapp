import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const supermarkets = pgTable("supermarkets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
});

export const items = pgTable("items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  supermarketId: varchar("supermarket_id").notNull().references(() => supermarkets.id, { onDelete: 'cascade' }),
  name: text("name").notNull(),
  price: real("price").notNull(),
});

export const meals = pgTable("meals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  ingredients: jsonb("ingredients").notNull().$type<MealIngredient[]>(),
});

export const weeklyPlans = pgTable("weekly_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  day: text("day").notNull(),
  mealId: varchar("meal_id").notNull().references(() => meals.id, { onDelete: 'cascade' }),
});

export interface MealIngredient {
  itemName: string;
  quantity: number;
}

export const insertSupermarketSchema = createInsertSchema(supermarkets).omit({ id: true });
export const insertItemSchema = createInsertSchema(items).omit({ id: true });
export const insertMealSchema = createInsertSchema(meals).omit({ id: true });
export const insertWeeklyPlanSchema = createInsertSchema(weeklyPlans).omit({ id: true });

export type InsertSupermarket = z.infer<typeof insertSupermarketSchema>;
export type InsertItem = z.infer<typeof insertItemSchema>;
export type InsertMeal = z.infer<typeof insertMealSchema>;
export type InsertWeeklyPlan = z.infer<typeof insertWeeklyPlanSchema>;

export type Supermarket = typeof supermarkets.$inferSelect;
export type Item = typeof items.$inferSelect;
export type Meal = typeof meals.$inferSelect;
export type WeeklyPlan = typeof weeklyPlans.$inferSelect;
