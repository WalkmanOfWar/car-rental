/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Car, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiPrivate } from "@/api/axios";
import { toast } from "sonner";

type BookingStatus = "UPCOMING" | "ACTIVE" | "COMPLETED" | "CANCELLED";
type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

interface Booking {
  id: number;
  carName: string;
  carImageUrl?: string | null;
  pickupDate: string; // ISO string, np. "2025-01-15"
  returnDate: string; // ISO string
  pickupLocation?: string | null;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  totalPrice: number;
}

export function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<number | null>(null);
  const [payingId, setPayingId] = useState<number | null>(null);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await apiPrivate.get<Booking[]>("/api/bookings/my");
      setBookings(res.data ?? []);
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.response?.data?.message ??
          "Nie udało się pobrać rezerwacji. Spróbuj ponownie."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchBookings();
  }, []);

  const handleBrowseCars = () => {
    navigate("/cars");
  };

  const handleCancel = async (bookingId: number) => {
    try {
      setCancellingId(bookingId);
      await apiPrivate.post(`/api/bookings/${bookingId}/cancel`);
      toast.success("Rezerwacja została anulowana.");
      await fetchBookings();
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.response?.data?.message ??
          "Nie udało się anulować rezerwacji. Spróbuj ponownie."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const handlePay = async (bookingId: number) => {
    try {
      setPayingId(bookingId);
      await apiPrivate.post(`/api/bookings/${bookingId}/pay`);
      toast.success("Rezerwacja została opłacona.");
      await fetchBookings();
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.response?.data?.message ??
          "Nie udało się opłacić rezerwacji. Spróbuj ponownie."
      );
    } finally {
      setPayingId(null);
    }
  };

  const getStatusLabel = (status: BookingStatus) => {
    switch (status) {
      case "ACTIVE":
        return "Aktywna";
      case "UPCOMING":
        return "Nadchodząca";
      case "COMPLETED":
        return "Zakończona";
      case "CANCELLED":
        return "Anulowana";
      default:
        return status;
    }
  };

  const getStatusVariant = (
    status: BookingStatus
  ): "default" | "secondary" | "outline" | "destructive" => {
    switch (status) {
      case "ACTIVE":
        return "default";
      case "UPCOMING":
        return "outline";
      case "COMPLETED":
        return "secondary";
      case "CANCELLED":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getPaymentLabel = (status: PaymentStatus) => {
    switch (status) {
      case "PENDING":
        return "Oczekuje na płatność";
      case "PAID":
        return "Opłacona";
      case "FAILED":
        return "Błąd płatności";
      case "REFUNDED":
        return "Zwrócona";
      default:
        return status;
    }
  };

  const getPaymentVariant = (
    status: PaymentStatus
  ): "default" | "secondary" | "outline" | "destructive" => {
    switch (status) {
      case "PENDING":
        return "outline";
      case "PAID":
        return "default";
      case "FAILED":
        return "destructive";
      case "REFUNDED":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const formatDate = (iso: string) => {
    return iso.split("T")[0];
  };

  const activeBookings = bookings.filter(
    (b) => b.status === "ACTIVE" || b.status === "UPCOMING"
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Aktywne Rezerwacje</h2>
          <p className="text-muted-foreground">
            Zarządzaj swoimi aktualnymi i nadchodzącymi wypożyczeniami
          </p>
        </div>
        <Card>
          <CardContent className="py-12 flex justify-center items-center">
            <p className="text-muted-foreground">Ładowanie rezerwacji…</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Aktywne Rezerwacje</h2>
        <p className="text-muted-foreground">
          Zarządzaj swoimi aktualnymi i nadchodzącymi wypożyczeniami
        </p>
      </div>

      {activeBookings.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Car className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">
              Brak aktywnych rezerwacji
            </p>
            <p className="text-muted-foreground text-center mb-4">
              Zacznij przeglądać naszą flotę i zarezerwuj swój wymarzony
              samochód
            </p>
            <Button onClick={handleBrowseCars}>Przeglądaj samochody</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {activeBookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="relative w-full lg:w-48 h-32 rounded-lg overflow-hidden bg-muted">
                    <img
                      src={booking.carImageUrl || "/placeholder.svg"}
                      alt={booking.carName}
                      className="object-cover w-full h-full rounded-lg"
                    />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">
                          {booking.carName}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Rezerwacja #{booking.id}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant={getStatusVariant(booking.status)}>
                          {getStatusLabel(booking.status)}
                        </Badge>
                        <Badge
                          variant={getPaymentVariant(booking.paymentStatus)}
                        >
                          <CreditCard className="h-3 w-3 mr-1" />
                          {getPaymentLabel(booking.paymentStatus)}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {formatDate(booking.pickupDate)} –{" "}
                          {formatDate(booking.returnDate)}
                        </span>
                      </div>
                      {booking.pickupLocation && (
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{booking.pickupLocation}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Całkowity koszt
                        </p>
                        <p className="text-2xl font-bold">
                          {booking.totalPrice} zł
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {booking.paymentStatus === "PENDING" && (
                          <>
                            <Button
                              variant="outline"
                              onClick={() => handlePay(booking.id)}
                              disabled={payingId === booking.id}
                            >
                              {payingId === booking.id ? "Opłacanie…" : "Opłać"}
                            </Button>
                            <Button
                              variant="destructive"
                              onClick={() => handleCancel(booking.id)}
                              disabled={cancellingId === booking.id}
                            >
                              {cancellingId === booking.id
                                ? "Anulowanie…"
                                : "Anuluj"}
                            </Button>
                          </>
                        )}

                        {booking.status === "UPCOMING" &&
                          booking.paymentStatus === "PAID" && (
                            <span className="text-sm text-muted-foreground">
                              Rezerwacja opłacona
                            </span>
                          )}

                        {booking.status === "ACTIVE" &&
                          booking.paymentStatus === "PAID" && (
                            <span className="text-sm text-muted-foreground">
                              Trwa wypożyczenie
                            </span>
                          )}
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
