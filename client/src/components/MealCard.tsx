import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed, Edit, Trash2, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MealCardProps {
  id: string;
  name: string;
  ingredientCount: number;
  estimatedCost?: number;
  onEdit?: () => void;
  onDelete?: () => void;
  onSelect?: () => void;
  compact?: boolean;
}

export default function MealCard({
  name,
  ingredientCount,
  estimatedCost,
  onEdit,
  onDelete,
  onSelect,
  compact = false,
}: MealCardProps) {
  if (compact) {
    return (
      <Card className="hover-elevate active-elevate-2 cursor-pointer" onClick={onSelect} data-testid="card-meal-compact">
        <CardContent className="p-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium truncate">{name}</h4>
              <p className="text-xs text-muted-foreground">
                {ingredientCount} ingredients
              </p>
            </div>
            {estimatedCost !== undefined && (
              <span className="text-sm font-mono font-semibold text-primary whitespace-nowrap">
                £{estimatedCost.toFixed(2)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover-elevate active-elevate-2">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-5 w-5 text-primary" />
          <CardTitle className="text-base font-semibold">{name}</CardTitle>
        </div>
        <div className="flex items-center gap-1">
          {onEdit && (
            <Button
              size="icon"
              variant="ghost"
              onClick={onEdit}
              data-testid="button-edit-meal"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              size="icon"
              variant="ghost"
              onClick={onDelete}
              data-testid="button-delete-meal"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Ingredients</span>
          </div>
          <Badge variant="secondary" data-testid="text-ingredient-count">
            {ingredientCount}
          </Badge>
        </div>
        {estimatedCost !== undefined && (
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-sm font-medium">Estimated Cost</span>
            <span className="text-base font-mono font-semibold text-primary" data-testid="text-cost">
              £{estimatedCost.toFixed(2)}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
