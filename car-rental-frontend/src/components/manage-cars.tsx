import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";
import { apiPrivate } from "@/api/axios";
import { toast } from "sonner";

export interface AdminCarDto {
  id: number;
  name: string;
  category: string;
  pricePerDay: number;
  bookingsCount: number;
  mainImageUrl?: string | null;
}

export function ManageCars() {
  const [cars, setCars] = useState<AdminCarDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadCars = async () => {
      try {
        setLoading(true);
        const res = await apiPrivate.get<AdminCarDto[]>("/api/admin/cars");
        setCars(res.data);
      } catch (err) {
        console.error(err);
        toast?.error?.("Nie udało się pobrać listy samochodów");
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return cars;

    return cars.filter((car) => {
      const inName = car.name.toLowerCase().includes(q);
      const inCategory = car.category.toLowerCase().includes(q);
      return inName || inCategory;
    });
  }, [cars, searchQuery]);

  const handleDelete = async (id: number) => {
    const yes = window.confirm("Na pewno chcesz usunąć ten samochód?");
    if (!yes) return;

    try {
      await apiPrivate.delete(`/api/admin/cars/${id}`);
      setCars((prev) => prev.filter((c) => c.id !== id));
      toast?.success?.("Samochód został usunięty");
    } catch (err) {
      console.error(err);
      toast?.error?.("Nie udało się usunąć samochodu");
    }
  };

  const handleAdd = () => {
    navigate("/admin/cars/new");
  };

  const handleView = (id: number) => {
    navigate(`/cars/${id}`);
  };

  const handleEdit = (id: number) => {
    navigate(`/admin/cars/${id}/edit`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold mb-2">
            Zarządzanie Samochodami
          </h2>
          <p className="text-muted-foreground">
            Dodawaj, edytuj i usuwaj samochody z floty
          </p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Dodaj samochód
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Szukaj samochodu (nazwa / kategoria)..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-muted-foreground text-sm">Ładowanie samochodów...</p>
      ) : filteredCars.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          Brak samochodów do wyświetlenia.
        </p>
      ) : (
        <div className="grid gap-4">
          {filteredCars.map((car) => (
            <Card key={car.id}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative w-full sm:w-32 h-24 rounded-lg overflow-hidden bg-muted">
                    <img
                      src={car.mainImageUrl || "/placeholder.svg"}
                      alt={car.name}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{car.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {car.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Cena za dzień
                          </p>
                          <p className="font-semibold">{car.pricePerDay} zł</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Rezerwacje
                          </p>
                          <p className="font-semibold">{car.bookingsCount}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleView(car.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(car.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(car.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
