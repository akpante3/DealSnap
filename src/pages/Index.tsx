import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchBar } from "@/components/SearchBar";
import { CategorySelect } from "@/components/CategorySelect";
import { StoreMultiSelect } from "@/components/StoreMultiSelect";
import { ResultsTable } from "@/components/ResultsTable";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { Category, Store, STORES, Offer } from "@/lib/types";
import { searchOffers } from "@/lib/search";
import { TrendingUp, ArrowUp, Sparkles, Download, Zap } from "lucide-react";
import { motion } from "framer-motion";


const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState<Category>(
    (searchParams.get("cat") as Category) || "All"
  );
  const [selectedStores, setSelectedStores] = useState<Store[]>(
    searchParams.get("sites")?.split(",") as Store[] || [...STORES]
  );
  
  const [offers, setOffers] = useState<Offer[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Initialize from URL params on mount
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      handleSearch();
    }
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);

    // Extract domain hint from URL if provided
    let urlDomainHint: string | undefined;
    if (url) {
      try {
        const urlObj = new URL(url);
        urlDomainHint = urlObj.hostname;
      } catch {
        // Invalid URL, ignore
      }
    }

    // Update URL params
    const params = new URLSearchParams();
    params.set("q", query);
    params.set("cat", category);
    if (selectedStores.length < STORES.length) {
      params.set("sites", selectedStores.join(","));
    }
    setSearchParams(params);

    // Perform search
    const result = await searchOffers({
      query,
      urlDomainHint,
      category,
      selectedStores,
    });

    setOffers(result.offers);
    setErrors(result.errors);
    setLoading(false);
  };

  const scrollToSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">DealSnap</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
      <header className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-16"
        >
          <div className="inline-block">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-semibold shadow-card"
            >
              <Sparkles className="h-4 w-4" />
              No Signup Required
            </motion.div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Create Professional ID Cards
            <br />
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              In Seconds
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose a template, fill the form, and generate beautiful badges & passes instantly. 
            Perfect for events, offices, schools, and parties.
          </p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 pt-6"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="h-4 w-4 text-accent" />
              <span>Instant Preview</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Download className="h-4 w-4 text-accent" />
              <span>Export PDF/PNG</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>Fully Customizable</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Template Gallery */}
      </header>
        {/* Search Panel */}
        <Card className="p-6 mb-8 gradient-card hover-lift">
          <div className="space-y-6">
            <SearchBar
              query={query}
              url={url}
              onQueryChange={setQuery}
              onUrlChange={setUrl}
            />
            
            <div className="grid md:grid-cols-2 gap-6">
              <CategorySelect value={category} onChange={setCategory} />
              <StoreMultiSelect
                selectedStores={selectedStores}
                onChange={setSelectedStores}
              />
            </div>

            <Button
              onClick={handleSearch}
              disabled={loading || !query.trim()}
              className="w-full h-12 text-base font-semibold"
              size="lg"
            >
              {loading ? "Searching..." : "Compare Prices"}
            </Button>
          </div>
        </Card>

        {/* Results Section */}
        {hasSearched && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {loading ? "Searching..." : `Found ${offers.length} offer${offers.length !== 1 ? "s" : ""}`}
              </h2>
              {offers.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={scrollToSearch}
                  className="flex items-center gap-1"
                >
                  <ArrowUp className="h-4 w-4" />
                  Refine search
                </Button>
              )}
            </div>

            {errors.length > 0 && (
              <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-600 dark:text-yellow-400">
                <strong>Note:</strong> Couldn't fetch from some stores. Showing partial results.
              </div>
            )}

            {loading ? (
              <LoadingSkeleton />
            ) : offers.length > 0 ? (
              <ResultsTable offers={offers} />
            ) : (
              <EmptyState
                type="empty"
                message="No offers found. Try a broader search or different category."
              />
            )}
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            Prices may change. Always confirm the final price on the store's website before
            purchasing.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
