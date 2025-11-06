import { Search, Link2 } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  query: string;
  url: string;
  onQueryChange: (value: string) => void;
  onUrlChange: (value: string) => void;
}

export const SearchBar = ({ query, url, onQueryChange, onUrlChange }: SearchBarProps) => {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search anything (electronics, fashion, books...)"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>
      <div className="relative">
        <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Paste product URL (optional)"
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>
    </div>
  );
};
