import { Search, AlertCircle } from "lucide-react";

interface EmptyStateProps {
  type: "empty" | "error";
  message: string;
}

export const EmptyState = ({ type, message }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      {type === "empty" ? (
        <Search className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
      ) : (
        <AlertCircle className="h-16 w-16 text-yellow-500 mb-4" />
      )}
      <h3 className="text-xl font-semibold mb-2">
        {type === "empty" ? "No Results Found" : "Partial Results"}
      </h3>
      <p className="text-muted-foreground max-w-md">{message}</p>
    </div>
  );
};
