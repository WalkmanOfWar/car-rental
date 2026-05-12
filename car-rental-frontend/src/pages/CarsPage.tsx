import { CarList } from "@/components/car-list";
import { Header } from "@/components/ui/header";

export default function CarsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Dostępne samochody</h1>
          <p className="text-muted-foreground">
            Znajdź idealny samochód dla siebie
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <main className="lg:col-span-4">
            <CarList />
          </main>
        </div>
      </div>
    </div>
  );
}
