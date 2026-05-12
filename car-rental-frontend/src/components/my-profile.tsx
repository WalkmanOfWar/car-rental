import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { apiPrivate } from "@/api/axios";
import { toast } from "sonner"; // tak jak przy bookingach

type ProfileDto = {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string | null;
  address: string | null;
};

type PaymentMethodDto = {
  id: number;
  brand: string; // "VISA", "MASTERCARD"
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  defaultMethod: boolean;
};

export function MyProfile() {
  const [profile, setProfile] = useState<ProfileDto | null>(null);
  const [cards, setCards] = useState<PaymentMethodDto[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cardsLoading, setCardsLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileRes, cardsRes] = await Promise.all([
          apiPrivate.get<ProfileDto>("/api/profile"),
          apiPrivate.get<PaymentMethodDto[]>("/api/profile/payment-methods"),
        ]);
        setProfile(profileRes.data);
        setCards(cardsRes.data);
      } catch (e) {
        console.error(e);
        toast.error("Nie udało się załadować profilu.");
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const handleChange =
    (field: keyof ProfileDto) => (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!profile) return;
      setProfile({ ...profile, [field]: e.target.value });
    };

  const handleSave = async () => {
    if (!profile) return;
    setSaving(true);
    try {
      await apiPrivate.put("/api/profile", {
        firstName: profile.firstName,
        lastName: profile.lastName,
        telephone: profile.telephone,
      });
      toast.success("Profil został zapisany.");
    } catch (e) {
      console.error(e);
      toast.error("Nie udało się zapisać profilu.");
    } finally {
      setSaving(false);
    }
  };

  const reloadCards = async () => {
    setCardsLoading(true);
    try {
      const res = await apiPrivate.get<PaymentMethodDto[]>(
        "/api/profile/payment-methods"
      );
      setCards(res.data);
    } catch (e) {
      console.error(e);
      toast.error("Nie udało się odświeżyć metod płatności.");
    } finally {
      setCardsLoading(false);
    }
  };

  const handleAddCard = async () => {
    try {
      await apiPrivate.post("/api/profile/payment-methods");
      toast.success("Dodano przykładową kartę.");
      await reloadCards();
    } catch (e) {
      console.error(e);
      toast.error("Nie udało się dodać karty.");
    }
  };

  const handleDeleteCard = async (id: number) => {
    try {
      await apiPrivate.delete(`/api/profile/payment-methods/${id}`);
      toast.success("Karta usunięta.");
      setCards((prev) => prev.filter((c) => c.id !== id));
    } catch (e) {
      console.error(e);
      toast.error("Nie udało się usunąć karty.");
    }
  };

  if (loading || !profile) {
    return <p>Ładowanie profilu...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Mój Profil</h2>
        <p className="text-muted-foreground">
          Zarządzaj swoimi danymi osobowymi i ustawieniami konta
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Dane osobowe</CardTitle>
            <CardDescription>
              Zaktualizuj swoje informacje kontaktowe
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">Imię</Label>
                <Input
                  id="firstName"
                  value={profile.firstName}
                  onChange={handleChange("firstName")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nazwisko</Label>
                <Input
                  id="lastName"
                  value={profile.lastName}
                  onChange={handleChange("lastName")}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  className="pl-9"
                  value={profile.email}
                  disabled
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="telephone">Telefon</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="telephone"
                  type="tel"
                  className="pl-9"
                  value={profile.telephone ?? ""}
                  onChange={handleChange("telephone")}
                />
              </div>
            </div>

            <Separator />

            <div className="flex justify-end gap-2">
              {/* Możesz dorobić reset do danych z backendu – na razie zostawmy */}
              <Button
                variant="outline"
                type="button"
                onClick={() => window.location.reload()}
              >
                Anuluj
              </Button>
              <Button type="button" onClick={handleSave} disabled={saving}>
                {saving ? "Zapisywanie..." : "Zapisz zmiany"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Metody płatności</CardTitle>
          <CardDescription>
            Zarządzaj swoimi kartami płatniczymi (mock – tylko do rezerwacji)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {cards.length === 0 && !cardsLoading && (
            <p className="text-sm text-muted-foreground">
              Nie masz jeszcze zapisanych kart.
            </p>
          )}

          {cards.map((card) => (
            <div
              key={card.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">
                    {card.brand} •••• {card.last4}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Wygasa {card.expiryMonth.toString().padStart(2, "0")}/
                    {card.expiryYear}
                    {card.defaultMethod && " · domyślna"}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteCard(card.id)}
              >
                Usuń
              </Button>
            </div>
          ))}

          <Button
            variant="outline"
            className="w-full bg-transparent"
            type="button"
            onClick={handleAddCard}
            disabled={cardsLoading}
          >
            {cardsLoading ? "Przetwarzanie..." : "Dodaj nową kartę (mock)"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
