import { Search, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SearchBar() {
  return (
    <div className="glass rounded-2xl p-2 shadow-elevated">
      <div className="flex flex-col md:flex-row md:items-center gap-2">
        <div className="flex items-center gap-2 flex-1 px-3 py-2.5">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            type="text"
            placeholder="Métier, compétence ou poste recherché"
            className="bg-transparent w-full outline-none text-sm placeholder:text-muted-foreground"
          />
        </div>
        <div className="hidden md:block w-px h-8 bg-border" />
        <div className="flex items-center gap-2 md:w-56 px-3 py-2.5 border-t md:border-t-0">
          <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
          <select className="bg-transparent w-full outline-none text-sm appearance-none cursor-pointer">
            <option>Toutes les villes</option>
            <option>Bamako</option>
            <option>Ségou</option>
            <option>Mopti</option>
            <option>Sikasso</option>
            <option>Kayes</option>
          </select>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
        <Button variant="hero" size="lg" className="md:w-auto">
          <Search className="h-4 w-4" /> Rechercher
        </Button>
      </div>
    </div>
  );
}
