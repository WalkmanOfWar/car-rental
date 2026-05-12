import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Loader2 } from "lucide-react";
import { apiPrivate } from "@/api/axios";
import { toast } from "sonner";

interface NewCarForm {
  name: string;
  category: string;
  pricePerDay: number | null;
  year: number | null;
  seats: number | null;
  fuel: string;
  transmission: string;
  description: string;
}

export default function NewCarPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<NewCarForm>({
    name: "",
    category: "",
    pricePerDay: null,
    year: null,
    seats: null,
    fuel: "",
    transmission: "",
    description: "",
  });

  const handleChange =
    (field: keyof NewCarForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const raw = e.target.value;

      // numery
      if (field === "pricePerDay" || field === "year" || field === "seats") {
        setForm((prev) => ({
          ...prev,
          [field]: raw === "" ? null : Number(raw),
        }));
      } else {
        setForm((prev) => ({
          ...prev,
          [field]: raw,
        }));
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || form.pricePerDay == null) {
      toast?.error?.("Uzupełnij nazwę oraz cenę za dzień");
      return;
    }

    setSaving(true);
    try {
      await apiPrivate.post("/api/admin/cars", {
        name: form.name,
        category: form.category || null,
        pricePerDay: form.pricePerDay,
        year: form.year,
        seats: form.seats,
        fuel: form.fuel || null,
        transmission: form.transmission || null,
        description: form.description || null,
      });

      toast?.success?.("Samochód został dodany ✅");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      toast?.error?.("Nie udało się dodać samochodu");
    } finally {
      setSaving(false);
    }
  };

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
              <h1 className="text-3xl font-bold">Dodaj nowy samochód</h1>
            </div>
            <p className="text-muted-foreground">
              Uzupełnij podstawowe informacje o pojeździe
            </p>
          </div>
        </div>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Nowy samochód</CardTitle>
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
                    value={form.name}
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
                    value={form.category}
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
                    value={form.pricePerDay ?? ""}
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
                    value={form.year ?? ""}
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
                    value={form.seats ?? ""}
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
                    value={form.fuel}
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
                    value={form.transmission}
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
                  value={form.description}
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
                  {saving ? "Dodawanie..." : "Dodaj samochód"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
