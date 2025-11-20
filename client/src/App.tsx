import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UtensilsCrossed, Store, CalendarDays, ShoppingCart } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import MealsPage from "@/pages/MealsPage";
import SupermarketsPage from "@/pages/SupermarketsPage";
import WeeklyPlanPage from "@/pages/WeeklyPlanPage";
import ShoppingListPage from "@/pages/ShoppingListPage";

function Navigation() {
  const [location, setLocation] = useLocation();

  const routes = [
    { path: "/", label: "Meals", icon: UtensilsCrossed },
    { path: "/supermarkets", label: "Supermarkets", icon: Store },
    { path: "/weekly-plan", label: "Weekly Plan", icon: CalendarDays },
    { path: "/shopping-list", label: "Shopping List", icon: ShoppingCart },
  ];

  const currentTab = routes.find((r) => r.path === location)?.path || "/";

  return (
    <div className="border-b sticky top-0 bg-background z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <UtensilsCrossed className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">MealPlanner</h1>
          </div>

          <div className="flex-1 flex justify-center px-8">
            <Tabs value={currentTab} onValueChange={setLocation} className="w-full max-w-2xl">
              <TabsList className="grid w-full grid-cols-4">
                {routes.map((route) => (
                  <TabsTrigger
                    key={route.path}
                    value={route.path}
                    className="gap-2"
                    data-testid={`tab-${route.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <route.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{route.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

function Router() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Switch>
        <Route path="/" component={MealsPage} />
        <Route path="/supermarkets" component={SupermarketsPage} />
        <Route path="/weekly-plan" component={WeeklyPlanPage} />
        <Route path="/shopping-list" component={ShoppingListPage} />
        <Route component={() => <div>404 - Page not found</div>} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Navigation />
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
