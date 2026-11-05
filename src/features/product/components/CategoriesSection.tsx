import { ListFilter } from "lucide-react";
import { Link } from "react-router-dom";
import type { Category } from "@/features/category/types/category.types";

interface CategoriesSectionProps {
  categories: Category[];
}

const CategoriesSection = ({ categories }: CategoriesSectionProps) => {
  if (categories.length === 0) return null;

  return (
    <nav
      id="categorias"
      aria-label="Filtrar produtos por categoria"
      className="py-4 sm:py-5"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
            <ListFilter className="h-4 w-4" aria-hidden="true" />
            Categorias:
          </span>
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/produtos?category=${encodeURIComponent(category.name)}`}
              className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary active:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoriesSection;
