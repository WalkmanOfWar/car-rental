/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { apiPrivate } from "@/api/axios";

interface BookingHistoryItem {
  id: number;
  carName: string;
  carImageUrl?: string | null;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
  status: "COMPLETED" | "CANCELLED";
}

export function BookingHistory() {
  const [pastBookings, setPastBookings] = useState<BookingHistoryItem[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiPrivate.get("/api/bookings/history");
        setPastBookings(res.data);
      } catch (e: any) {
        console.error("Failed to load booking history", e);
      }
    };
    void load();
  }, []);

  const downloadInvoice = async (bookingId: number) => {
    const res = await apiPrivate.get(`/api/bookings/${bookingId}/invoice`, {
      responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${bookingId}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Historia Wypożyczeń</h2>
        <p className="text-muted-foreground">
          Przeglądaj swoje poprzednie rezerwacje
        </p>
      </div>

      <div className="grid gap-4">
        {pastBookings.map((booking) => (
          <Card key={booking.id}>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative w-full sm:w-32 h-24 rounded-lg overflow-hidden bg-muted">
                  <img
                    src={booking.carImageUrl || "/placeholder.svg"}
                    className="object-cover w-full h-full rounded-lg"
                  />
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{booking.carName}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {booking.pickupDate} - {booking.returnDate}
                        </span>
                      </div>
                    </div>
                    <Badge variant="outline">{booking.status}</Badge>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="font-semibold">{booking.totalPrice} zł</p>

                    {booking.status === "COMPLETED" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadInvoice(booking.id)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Pobierz PDF
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
