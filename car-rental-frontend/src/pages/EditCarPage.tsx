import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Loader2 } from "lucide-react";
import { apiPrivate } from "@/api/axios";
import { toast } from "sonner";

interface AdminCarDetails {
  id: number;
  name: string;
  category?: string | null;
  pricePerDay: number | null;
  year?: number | null;
  seats?: number | null;
  fuel?: string | null;
  transmission?: string | null;
  description?: string | null;
}

export default function EditCarPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<AdminCarDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchCar = async () => {
      try {
        const res = await apiPrivate.get<AdminCarDetails>(
          `/api/admin/cars/${id}`
        );
        setCar(res.data);
      } catch (err) {
        console.error(err);
        toast?.error?.("Nie udało się pobrać danych samochodu");
        navigate("/admin");
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id, navigate]);

  const handleChange =
    (field: keyof AdminCarDetails) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const raw = e.target.value;

      setCar((prev) => {
        if (!prev) return prev;

        // numeryczne pola
        if (field === "pricePerDay" || field === "year" || field === "seats") {
          return {
            ...prev,
            [field]: raw === "" ? null : Number(raw),
          };
        }

        // stringi
        return {
          ...prev,
          [field]: raw,
        };
      });
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!car || !id) return;

    // minimalna walidacja
    if (!car.name || car.pricePerDay == null) {
      toast?.error?.("Uzupełnij nazwę oraz cenę za dzień");
      return;
    }

    setSaving(true);
    try {
      await apiPrivate.put(`/api/admin/cars/${id}`, {
        name: car.name,
        category: car.category,
        pricePerDay: car.pricePerDay,
        year: car.year,
        seats: car.seats,
        fuel: car.fuel,
        transmission: car.transmission,
        description: car.description,
      });

      toast?.success?.("Samochód zapisany ✅");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      toast?.error?.("Nie udało się zapisać zmian");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <p className="text-muted-foreground mb-4">
            Nie znaleziono samochodu.
          </p>
          <Link to="/admin">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Wróć do listy
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link to="/admin">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <h1 className="text-3xl font-bold">Edycja samochodu</h1>
            </div>
            <p className="text-muted-foreground">
              Zaktualizuj dane pojazdu w Twojej flocie
            </p>
          </div>
        </div>

        <Card className="">
          <CardHeader>
            <CardTitle className="text-2xl">{car.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-semibold">
                    Nazwa
                  </Label>
                  <Input
                    id="name"
                    value={car.name}
                    onChange={handleChange("name")}
                    placeholder="Np. Toyota Corolla"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="font-semibold">
                    Kategoria
                  </Label>
                  <Input
                    id="category"
                    value={car.category ?? ""}
                    onChange={handleChange("category")}
                    placeholder="Np. SUV, Sedan"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pricePerDay" className="font-semibold">
                    Cena za dzień (PLN)
                  </Label>
                  <Input
                    id="pricePerDay"
                    type="number"
                    min={0}
                    value={car.pricePerDay ?? ""}
                    onChange={handleChange("pricePerDay")}
                    placeholder="Np. 150"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year" className="font-semibold">
                    Rok produkcji
                  </Label>
                  <Input
                    id="year"
                    type="number"
                    min={1980}
                    max={2100}
                    value={car.year ?? ""}
                    onChange={handleChange("year")}
                    placeholder="Np. 2023"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seats" className="font-semibold">
                    Liczba miejsc
                  </Label>
                  <Input
                    id="seats"
                    type="number"
                    min={1}
                    max={9}
                    value={car.seats ?? ""}
                    onChange={handleChange("seats")}
                    placeholder="Np. 5"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fuel" className="font-semibold">
                    Paliwo
                  </Label>
                  <Input
                    id="fuel"
                    value={car.fuel ?? ""}
                    onChange={handleChange("fuel")}
                    placeholder="Np. Benzyna, Diesel"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="transmission" className="font-semibold">
                    Skrzynia biegów
                  </Label>
                  <Input
                    id="transmission"
                    value={car.transmission ?? ""}
                    onChange={handleChange("transmission")}
                    placeholder="Np. Automat, Manual"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-semibold">
                  Opis
                </Label>
                <Textarea
                  id="description"
                  rows={5}
                  value={car.description ?? ""}
                  onChange={handleChange("description")}
                  placeholder="Krótki opis samochodu widoczny na stronie..."
                  className="resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t pt-6">
                <Link to="/admin">
                  <Button type="button" variant="outline">
                    Anuluj
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={saving}
                  className="min-w-[140px]"
                >
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {saving ? "Zapisywanie..." : "Zapisz zmiany"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
