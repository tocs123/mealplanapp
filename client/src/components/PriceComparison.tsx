import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Store, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShoppingItem {
  name: string;
  quantity: number;
  price: number;
}

interface SupermarketComparison {
  supermarketId: string;
  supermarketName: string;
  items: ShoppingItem[];
  totalCost: number;
  missingItems: string[];
}

interface PriceComparisonProps {
  comparisons: SupermarketComparison[];
  onSelectSupermarket?: (supermarketId: string) => void;
}

export default function PriceComparison({
  comparisons,
  onSelectSupermarket,
}: PriceComparisonProps) {
  if (comparisons.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No supermarkets available for comparison.</p>
      </div>
    );
  }

  const cheapest = comparisons.reduce((prev, curr) =>
    curr.totalCost < prev.totalCost ? curr : prev
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {comparisons.map((comparison) => {
        const isCheapest = comparison.supermarketId === cheapest.supermarketId;
        return (
          <Card
            key={comparison.supermarketId}
            className={isCheapest ? "border-primary" : ""}
            data-testid={`card-comparison-${comparison.supermarketId}`}
          >
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-3">
              <div className="flex items-center gap-2">
                <Store className="h-5 w-5 text-primary" />
                <CardTitle className="text-base font-semibold">
                  {comparison.supermarketName}
                </CardTitle>
              </div>
              {isCheapest && (
                <Badge variant="default" className="gap-1">
                  <Crown className="h-3 w-3" />
                  Cheapest
                </Badge>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-2xl font-mono font-bold text-primary">
                  £{comparison.totalCost.toFixed(2)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {comparison.items.length} items
                </div>
              </div>

              {comparison.missingItems.length > 0 && (
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium text-muted-foreground mb-1">
                    Missing Items ({comparison.missingItems.length})
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {comparison.missingItems.slice(0, 3).map((item, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="text-xs"
                      >
                        {item}
                      </Badge>
                    ))}
                    {comparison.missingItems.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{comparison.missingItems.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {onSelectSupermarket && (
                <Button
                  onClick={() => onSelectSupermarket(comparison.supermarketId)}
                  variant={isCheapest ? "default" : "outline"}
                  className="w-full"
                  data-testid={`button-select-${comparison.supermarketId}`}
                >
                  View Details
                </Button>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
