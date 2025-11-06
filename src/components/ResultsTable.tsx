import { Offer } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Package, PackageX, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResultsTableProps {
  offers: Offer[];
}

export const ResultsTable = ({ offers }: ResultsTableProps) => {
  const formatPrice = (price: number, currency: string) => {
    if (currency === "USD") {
      return `$${price.toFixed(2)}`;
    }
    if (currency === "NGN") {
      return `₦${price.toLocaleString()}`;
    }
    return `${currency} ${price}`;
  };

  const getAvailabilityBadge = (availability?: string) => {
    if (availability === "in_stock") {
      return (
        <Badge variant="outline" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
          <Package className="h-3 w-3 mr-1" />
          In Stock
        </Badge>
      );
    }
    if (availability === "out_of_stock") {
      return (
        <Badge variant="outline" className="bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20">
          <PackageX className="h-3 w-3 mr-1" />
          Out of Stock
        </Badge>
      );
    }
    if (availability === "preorder") {
      return (
        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20">
          <Clock className="h-3 w-3 mr-1" />
          Pre-order
        </Badge>
      );
    }
    return null;
  };

  return (
    <div className="rounded-lg border overflow-hidden animate-fade-in">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Store</TableHead>
            <TableHead className="font-semibold">Product</TableHead>
            <TableHead className="font-semibold">Price</TableHead>
            <TableHead className="font-semibold">Availability</TableHead>
            <TableHead className="font-semibold text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {offers.map((offer, index) => (
            <TableRow key={`${offer.store}-${index}`} className="hover:bg-muted/30 transition-colors">
              <TableCell className="font-medium">{offer.store}</TableCell>
              <TableCell className="max-w-md">
                <span className="line-clamp-2">{offer.title}</span>
              </TableCell>
              <TableCell className="font-semibold text-primary">
                {formatPrice(offer.price, offer.currency)}
              </TableCell>
              <TableCell>{getAvailabilityBadge(offer.availability)}</TableCell>
              <TableCell className="text-right">
                <Button
                  size="sm"
                  variant="ghost"
                  asChild
                  className="hover:bg-primary/10"
                >
                  <a
                    href={offer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    Open
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
