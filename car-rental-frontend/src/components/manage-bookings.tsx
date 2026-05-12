import { useEffect, useMemo, useState } from "react";
import { apiPrivate } from "@/api/axios";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Search, CheckCircle, XCircle } from "lucide-react";

export type AdminBookingStatus =
  | "ACTIVE"
  | "UPCOMING"
  | "COMPLETED"
  | "CANCELLED";

export interface AdminBookingDto {
  id: number;
  userName: string;
  carName: string;
  pickupDate: string; // ISO yyyy-MM-dd
  returnDate: string;
  totalPrice: number;
  status: AdminBookingStatus;
}

const statusLabel: Record<AdminBookingStatus, string> = {
  ACTIVE: "Aktywna",
  UPCOMING: "Nadchodząca",
  COMPLETED: "Zakończona",
  CANCELLED: "Anulowana",
};

const statusVariant: Record<
  AdminBookingStatus,
  "default" | "secondary" | "outline" | "destructive"
> = {
  ACTIVE: "default",
  UPCOMING: "secondary",
  COMPLETED: "outline",
  CANCELLED: "destructive",
};

type StatusFilter = "all" | AdminBookingStatus;

export function ManageBookings() {
  const [bookings, setBookings] = useState<AdminBookingDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await apiPrivate.get<AdminBookingDto[]>(
          "/api/admin/bookings"
        );
        setBookings(res.data);
      } catch (e) {
        console.error("Nie udało się pobrać rezerwacji admina", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "all" ? true : b.status === statusFilter;

      const term = search.trim().toLowerCase();
      const matchesSearch =
        term.length === 0 ||
        b.userName.toLowerCase().includes(term) ||
        b.carName.toLowerCase().includes(term) ||
        String(b.id).includes(term);

      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, search]);

  const updateBookingStatusLocal = (id: number, status: AdminBookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const handleMarkCompleted = async (id: number) => {
    try {
      await apiPrivate.patch(`/api/admin/bookings/${id}/complete`);
      updateBookingStatusLocal(id, "COMPLETED");
    } catch (e) {
      console.error("Nie udało się oznaczyć rezerwacji jako zakończonej", e);
    }
  };

  const handleCancel = async (id: number) => {
    try {
      await apiPrivate.patch(`/api/admin/bookings/${id}/cancel`);
      updateBookingStatusLocal(id, "CANCELLED");
    } catch (e) {
      console.error("Nie udało się anulować rezerwacji", e);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">
          Zarządzanie Rezerwacjami
        </h2>
        <p className="text-muted-foreground">
          Przeglądaj i zarządzaj wszystkimi rezerwacjami
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Szukaj po kliencie, aucie lub ID..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as StatusFilter)}
        >
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Wszystkie</SelectItem>
            <SelectItem value="ACTIVE">Aktywne</SelectItem>
            <SelectItem value="UPCOMING">Nadchodzące</SelectItem>
            <SelectItem value="COMPLETED">Zakończone</SelectItem>
            <SelectItem value="CANCELLED">Anulowane</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading && bookings.length === 0 && (
        <p className="text-sm text-muted-foreground">Ładowanie rezerwacji...</p>
      )}

      <div className="grid gap-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id}>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{booking.carName}</h3>
                      <p className="text-sm text-muted-foreground">
                        Rezerwacja #{booking.id}
                      </p>
                    </div>
                    <Badge variant={statusVariant[booking.status]}>
                      {statusLabel[booking.status]}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Klient</p>
                      <p className="font-medium">{booking.userName}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Data</p>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span className="font-medium">
                          {booking.pickupDate} - {booking.returnDate}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Wartość</p>
                      <p className="font-medium">{booking.totalPrice} zł</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  {booking.status === "UPCOMING" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleMarkCompleted(booking.id)}
                      >
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCancel(booking.id)}
                      >
                        <XCircle className="h-4 w-4 text-destructive" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {!loading && filteredBookings.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Brak rezerwacji dla wybranych filtrów.
          </p>
        )}
      </div>
    </div>
  );
}
