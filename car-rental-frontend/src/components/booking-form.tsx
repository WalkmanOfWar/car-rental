/* eslint-disable @typescript-eslint/no-explicit-any */
import type React from "react";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import { apiPrivate } from "@/api/axios";
import { toast } from "sonner";

interface Car {
  id: number;
  name: string;
  price: number;
}

export function BookingForm({ car }: { car: Car }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [days, setDays] = useState(0);
  const [loading, setLoading] = useState(false);

  const calculateDays = (start: string, end: string) => {
    if (start && end) {
      const startD = new Date(start);
      const endD = new Date(end);
      const diffTime = endD.getTime() - startD.getTime();
      if (diffTime <= 0) {
        setDays(0);
        return;
      }
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays);
    }
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setStartDate(value);
    calculateDays(value, endDate);
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEndDate(value);
    calculateDays(startDate, value);
  };

  const totalPrice = days * car.price;

  const handleSubmit = async () => {
    console.log("Rezerwacja samochodu", car.id, startDate, endDate);
    if (!startDate || !endDate) return;
    setLoading(true);
    try {
      await apiPrivate.post("/api/bookings", {
        carId: car.id,
        pickupDate: startDate,
        returnDate: endDate,
      });
      toast?.success?.("Rezerwacja utworzona 🎉");
      // możesz też przekierować do /my-bookings
      // navigate("/my-bookings");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ??
        "Nie udało się utworzyć rezerwacji. Spróbuj ponownie.";
      toast?.error?.(msg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rezerwacja</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="start-date">Data odbioru</Label>
          <div className="relative">
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={handleStartDateChange}
              min={new Date().toISOString().split("T")[0]}
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="end-date">Data zwrotu</Label>
          <div className="relative">
            <Input
              id="end-date"
              type="date"
              value={endDate}
              onChange={handleEndDateChange}
              min={startDate || new Date().toISOString().split("T")[0]}
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {days > 0 && (
          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span>Cena za dzień</span>
              <span>{car.price} zł</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Liczba dni</span>
              <span>{days}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Suma</span>
              <span className="text-primary">{totalPrice} zł</span>
            </div>
          </div>
        )}

        <Button
          className="w-full"
          size="lg"
          disabled={!startDate || !endDate || days <= 0 || loading}
          onClick={handleSubmit}
        >
          {loading ? "Przetwarzanie..." : "Zarezerwuj teraz"}
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          <p>Bezpłatna anulacja do 24h przed odbiorem</p>
        </div>
      </CardContent>
    </Card>
  );
}
