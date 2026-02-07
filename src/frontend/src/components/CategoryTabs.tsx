import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Category } from '../backend';

interface CategoryTabsProps {
  selectedCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
}

export default function CategoryTabs({ selectedCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="mb-8">
      <Tabs value={selectedCategory} onValueChange={(value) => onCategoryChange(value as Category | 'all')}>
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="all">सभी</TabsTrigger>
          <TabsTrigger value={Category.mens}>पुरुष</TabsTrigger>
          <TabsTrigger value={Category.womens}>महिला</TabsTrigger>
          <TabsTrigger value={Category.unisex}>यूनिसेक्स</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
