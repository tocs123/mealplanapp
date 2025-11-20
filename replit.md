# MealPlanner

A meal planning and supermarket price comparison web application that helps users plan weekly meals and optimize grocery shopping costs.

## Overview

MealPlanner allows users to:
- Create and manage supermarkets with item pricing
- Build custom meals from available items  
- Plan meals for each day of the week
- Generate consolidated shopping lists
- Compare total costs across different supermarkets

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   │   ├── ui/       # Shadcn UI components
│   │   │   ├── MealCard.tsx
│   │   │   ├── SupermarketCard.tsx
│   │   │   ├── MealDialog.tsx
│   │   │   ├── ItemDialog.tsx
│   │   │   ├── WeeklyCalendar.tsx
│   │   │   ├── PriceComparison.tsx
│   │   │   └── ShoppingList.tsx
│   │   ├── pages/        # Route pages
│   │   │   ├── MealsPage.tsx
│   │   │   ├── SupermarketsPage.tsx
│   │   │   ├── WeeklyPlanPage.tsx
│   │   │   └── ShoppingListPage.tsx
│   │   └── App.tsx       # Main app with navigation
├── server/                # Backend Express server
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route handlers
│   └── storage.ts        # In-memory data storage
└── shared/
    └── schema.ts         # TypeScript types & Zod schemas
```

## Tech Stack

### Frontend
- **React** - UI framework
- **Wouter** - Routing
- **TanStack Query** - Data fetching & caching
- **Shadcn UI** - Component library
- **Tailwind CSS** - Styling
- **Zod** - Schema validation

### Backend
- **Express.js** - Web server
- **TypeScript** - Type safety
- **In-memory storage** - Data persistence

## Features

### Supermarkets Management
- Create multiple supermarkets
- Add items with prices to each supermarket
- View and edit item pricing
- Delete supermarkets and items

### Meals Management
- Create meals with multiple ingredients
- Specify quantities for each ingredient
- View estimated costs based on average prices
- Edit and delete meals

### Weekly Planning
- 7-day calendar view (Monday-Sunday)
- Add meals to specific days
- Remove meals from schedule
- View total meal count and estimated weekly cost

### Shopping List
- Automatically consolidates ingredients from weekly plan
- Shows quantities needed for all meals
- Check off items as purchased
- Compare total costs across all supermarkets
- Highlights cheapest option
- Shows missing items per supermarket

## API Endpoints

### Supermarkets
- `GET /api/supermarkets` - List all supermarkets
- `POST /api/supermarkets` - Create supermarket
- `PATCH /api/supermarkets/:id` - Update supermarket
- `DELETE /api/supermarkets/:id` - Delete supermarket

### Items
- `GET /api/items` - Get all items
- `GET /api/supermarkets/:id/items` - Get items for a supermarket
- `POST /api/items` - Create item
- `PATCH /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### Meals
- `GET /api/meals` - List all meals
- `POST /api/meals` - Create meal
- `PATCH /api/meals/:id` - Update meal
- `DELETE /api/meals/:id` - Delete meal

### Weekly Plans
- `GET /api/weekly-plans` - Get all weekly plans
- `POST /api/weekly-plans` - Add meal to plan
- `DELETE /api/weekly-plans/:id` - Remove meal from plan

### Shopping List
- `GET /api/shopping-list` - Get consolidated list with price comparisons

## Data Models

### Supermarket
```typescript
{
  id: string
  name: string
}
```

### Item
```typescript
{
  id: string
  supermarketId: string
  name: string
  price: number
}
```

### Meal
```typescript
{
  id: string
  name: string
  ingredients: Array<{
    itemName: string
    quantity: number
  }>
}
```

### Weekly Plan
```typescript
{
  id: string
  day: string  // Monday, Tuesday, etc.
  mealId: string
}
```

## Development

The application runs on port 5000 with both frontend and backend served together.

### Running the App
```bash
npm run dev
```

This starts:
- Express server on port 5000
- Vite dev server for hot module replacement
- Frontend accessible at http://localhost:5000

### Key Libraries
- **React Query** - Handles data fetching with automatic caching and invalidation
- **Wouter** - Lightweight routing with hooks API
- **Shadcn UI** - Pre-styled, accessible components
- **Zod** - Runtime type validation for API requests

## User Workflow

1. **Set Up Supermarkets** - Add supermarkets you shop at
2. **Add Items & Prices** - Enter items available at each supermarket with their prices
3. **Create Meals** - Build meals using the items as ingredients with quantities
4. **Plan Your Week** - Assign meals to days of the week
5. **Generate Shopping List** - View consolidated items needed for all meals
6. **Compare Prices** - See which supermarket offers the best total price

## Design

The app follows a clean, productivity-focused design with:
- Inter font for readability
- JetBrains Mono for prices/numbers
- Green primary color (#36B37E)
- Consistent spacing and card-based layouts
- Dark mode support
- Responsive design for mobile and desktop

## Future Enhancements

Potential features for future development:
- Recipe instructions and cooking times
- Meal categories and dietary filters
- Nutritional information tracking
- Shopping list export (PDF/print)
- Meal photo uploads
- Portion size adjustments
- Database persistence (PostgreSQL)
- User authentication
- Multiple shopping lists
- Price history tracking
