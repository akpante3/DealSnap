import { Store, STORES } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Store as StoreIcon } from "lucide-react";

interface StoreMultiSelectProps {
  selectedStores: Store[];
  onChange: (stores: Store[]) => void;
}

export const StoreMultiSelect = ({ selectedStores, onChange }: StoreMultiSelectProps) => {
  const handleToggle = (store: Store) => {
    if (selectedStores.includes(store)) {
      onChange(selectedStores.filter((s) => s !== store));
    } else {
      onChange([...selectedStores, store]);
    }
  };

  const handleToggleAll = () => {
    if (selectedStores.length === STORES.length) {
      onChange([]);
    } else {
      onChange([...STORES]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium flex items-center gap-2">
        <StoreIcon className="h-4 w-4" />
        Stores
      </label>
      <div className="rounded-lg border bg-card p-4 space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="all-stores"
            checked={selectedStores.length === STORES.length}
            onCheckedChange={handleToggleAll}
          />
          <label
            htmlFor="all-stores"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
          >
            All Stores
          </label>
        </div>
        <div className="h-px bg-border" />
        <div className="grid grid-cols-2 gap-3">
          {STORES.map((store) => (
            <div key={store} className="flex items-center space-x-2">
              <Checkbox
                id={store}
                checked={selectedStores.includes(store)}
                onCheckedChange={() => handleToggle(store)}
              />
              <label
                htmlFor={store}
                className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {store}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
