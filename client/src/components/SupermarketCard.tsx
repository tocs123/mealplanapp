import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Store, Plus, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SupermarketCardProps {
  id: string;
  name: string;
  itemCount: number;
  onEdit?: () => void;
  onDelete?: () => void;
  onAddItem?: () => void;
}

export default function SupermarketCard({
  name,
  itemCount,
  onEdit,
  onDelete,
  onAddItem,
}: SupermarketCardProps) {
  return (
    <Card className="hover-elevate active-elevate-2">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <Store className="h-5 w-5 text-primary" />
          <CardTitle className="text-base font-semibold">{name}</CardTitle>
        </div>
        <div className="flex items-center gap-1">
          {onEdit && (
            <Button
              size="icon"
              variant="ghost"
              onClick={onEdit}
              data-testid="button-edit-supermarket"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              size="icon"
              variant="ghost"
              onClick={onDelete}
              data-testid="button-delete-supermarket"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Items</span>
          <Badge variant="secondary" data-testid="text-item-count">
            {itemCount}
          </Badge>
        </div>
        {onAddItem && (
          <Button
            onClick={onAddItem}
            className="w-full"
            variant="outline"
            data-testid="button-add-item"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
