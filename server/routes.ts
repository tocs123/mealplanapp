import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertSupermarketSchema,
  insertItemSchema,
  insertMealSchema,
  insertWeeklyPlanSchema,
  type Item,
  type Meal,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Supermarket routes
  app.get("/api/supermarkets", async (req, res) => {
    const supermarkets = await storage.getSupermarkets();
    res.json(supermarkets);
  });

  app.post("/api/supermarkets", async (req, res) => {
    try {
      const data = insertSupermarketSchema.parse(req.body);
      const supermarket = await storage.createSupermarket(data);
      res.json(supermarket);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/supermarkets/:id", async (req, res) => {
    try {
      const data = insertSupermarketSchema.partial().parse(req.body);
      const supermarket = await storage.updateSupermarket(req.params.id, data);
      if (!supermarket) {
        return res.status(404).json({ error: "Supermarket not found" });
      }
      res.json(supermarket);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/supermarkets/:id", async (req, res) => {
    await storage.deleteSupermarket(req.params.id);
    res.json({ success: true });
  });

  // Item routes
  app.get("/api/supermarkets/:supermarketId/items", async (req, res) => {
    const items = await storage.getItemsBySupermarket(req.params.supermarketId);
    res.json(items);
  });

  app.get("/api/items", async (req, res) => {
    const items = await storage.getAllItems();
    res.json(items);
  });

  app.post("/api/items", async (req, res) => {
    try {
      const data = insertItemSchema.parse(req.body);
      const item = await storage.createItem(data);
      res.json(item);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/items/:id", async (req, res) => {
    try {
      const data = insertItemSchema.partial().parse(req.body);
      const item = await storage.updateItem(req.params.id, data);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/items/:id", async (req, res) => {
    await storage.deleteItem(req.params.id);
    res.json({ success: true });
  });

  // Meal routes
  app.get("/api/meals", async (req, res) => {
    const meals = await storage.getMeals();
    res.json(meals);
  });

  app.post("/api/meals", async (req, res) => {
    try {
      const data = insertMealSchema.parse(req.body);
      const meal = await storage.createMeal(data);
      res.json(meal);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/meals/:id", async (req, res) => {
    try {
      const data = insertMealSchema.partial().parse(req.body);
      const meal = await storage.updateMeal(req.params.id, data);
      if (!meal) {
        return res.status(404).json({ error: "Meal not found" });
      }
      res.json(meal);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/meals/:id", async (req, res) => {
    await storage.deleteMeal(req.params.id);
    res.json({ success: true });
  });

  // Weekly plan routes
  app.get("/api/weekly-plans", async (req, res) => {
    const plans = await storage.getWeeklyPlans();
    res.json(plans);
  });

  app.post("/api/weekly-plans", async (req, res) => {
    try {
      const data = insertWeeklyPlanSchema.parse(req.body);
      const plan = await storage.createWeeklyPlan(data);
      res.json(plan);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/weekly-plans/:id", async (req, res) => {
    await storage.deleteWeeklyPlan(req.params.id);
    res.json({ success: true });
  });

  // Shopping list endpoint - generates consolidated list with price comparison
  app.get("/api/shopping-list", async (req, res) => {
    try {
      const plans = await storage.getWeeklyPlans();
      const meals = await storage.getMeals();
      const items = await storage.getAllItems();
      const supermarkets = await storage.getSupermarkets();

      // Consolidate ingredients from all weekly meals
      const ingredientMap = new Map<string, number>();
      
      for (const plan of plans) {
        const meal = meals.find(m => m.id === plan.mealId);
        if (meal) {
          for (const ingredient of meal.ingredients) {
            const current = ingredientMap.get(ingredient.itemName) || 0;
            ingredientMap.set(ingredient.itemName, current + ingredient.quantity);
          }
        }
      }

      // Calculate prices for each supermarket
      const comparisons = supermarkets.map(supermarket => {
        const supermarketItems = items.filter(item => item.supermarketId === supermarket.id);
        const shoppingItems = [];
        const missingItems = [];
        let totalCost = 0;

        for (const [itemName, quantity] of Array.from(ingredientMap.entries())) {
          const item = supermarketItems.find(i => i.name === itemName);
          if (item) {
            const itemTotal = item.price * quantity;
            shoppingItems.push({
              name: itemName,
              quantity,
              price: item.price,
              totalPrice: itemTotal,
            });
            totalCost += itemTotal;
          } else {
            missingItems.push(itemName);
          }
        }

        return {
          supermarketId: supermarket.id,
          supermarketName: supermarket.name,
          items: shoppingItems,
          totalCost,
          missingItems,
        };
      });

      // Generate shopping list items for the cheapest complete supermarket
      const completeComparisons = comparisons.filter(c => c.missingItems.length === 0);
      const cheapest = completeComparisons.length > 0 
        ? completeComparisons.reduce((prev, curr) => curr.totalCost < prev.totalCost ? curr : prev)
        : comparisons[0];

      const shoppingList = cheapest ? cheapest.items.map((item, index) => ({
        id: `${index}`,
        name: item.name,
        quantity: item.quantity,
        pricePerUnit: item.price,
        totalPrice: item.totalPrice,
        checked: false,
      })) : [];

      res.json({
        shoppingList,
        comparisons,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
