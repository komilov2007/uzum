import SidebarFilters from '../components/SidebarFilters';
import ProductGrid from '../components/ProductGrid';

export default function AppliancesPage() {
  return (
    <div className="max-w-7xl mx-auto mt-4 flex gap-4">
      <SidebarFilters />
      <main className="flex-1">
        <h1 className="text-2xl font-bold mb-4">Бытовая техника</h1>
        <ProductGrid />
      </main>
    </div>
  );
}
