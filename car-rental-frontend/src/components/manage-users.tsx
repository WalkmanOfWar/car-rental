/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { apiPrivate } from "@/api/axios";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Mail, Phone, Ban, Shield, Loader2 } from "lucide-react";
import { toast } from "sonner";

export interface AdminUserDto {
  id: number;
  name: string;
  email: string;
  phone: string;
  bookings: number;
  totalSpent: number;
  status: "ACTIVE" | "BLOCKED";
  role: "ROLE_USER" | "ROLE_ADMIN";
}

export function ManageUsers() {
  const [users, setUsers] = useState<AdminUserDto[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await apiPrivate.get<AdminUserDto[]>("/api/admin/users");
        setUsers(res.data);
      } catch (err: any) {
        console.error(err);
        const msg =
          err?.response?.data?.message ??
          "Nie udało się pobrać listy użytkowników.";
        setError(msg);
        toast.error?.(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }, [users, search]);

  const handleToggleStatus = async (user: AdminUserDto) => {
    const action = user.status === "ACTIVE" ? "block" : "unblock";
    try {
      await apiPrivate.post(`/api/admin/users/${user.id}/${action}`);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id
            ? {
                ...u,
                status: u.status === "ACTIVE" ? "BLOCKED" : "ACTIVE",
              }
            : u
        )
      );
      toast.success?.(
        user.status === "ACTIVE"
          ? `Użytkownik ${user.name} został zablokowany.`
          : `Użytkownik ${user.name} został odblokowany.`
      );
    } catch (err: any) {
      console.error(err);
      const msg =
        err?.response?.data?.message ??
        "Nie udało się zmienić statusu użytkownika.";
      toast.error?.(msg);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">
          Zarządzanie Użytkownikami
        </h2>
        <p className="text-muted-foreground">
          Przeglądaj i zarządzaj kontami użytkowników
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Szukaj użytkownika po imieniu lub mailu..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Ładowanie użytkowników...</span>
        </div>
      )}

      {error && !loading && <p className="text-sm text-red-500">{error}</p>}

      {!loading && filteredUsers.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Brak użytkowników do wyświetlenia.
        </p>
      )}

      <div className="grid gap-4">
        {filteredUsers.map((user) => (
          <Card key={user.id}>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{user.name}</h3>
                        {user.role === "ROLE_ADMIN" && (
                          <Badge variant="secondary">
                            <Shield className="h-3 w-3 mr-1" />
                            Admin
                          </Badge>
                        )}
                        <Badge
                          variant={
                            user.status === "ACTIVE" ? "default" : "destructive"
                          }
                        >
                          {user.status === "ACTIVE" ? "Aktywny" : "Zablokowany"}
                        </Badge>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          <span>{user.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex gap-6 text-sm">
                      <div>
                        <p className="text-muted-foreground">Rezerwacje</p>
                        <p className="font-semibold">{user.bookings}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Wydano</p>
                        <p className="font-semibold">{user.totalSpent} zł</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleToggleStatus(user)}
                      >
                        <Ban className="h-4 w-4 text-destructive" />
                        <span className="ml-1 text-xs">
                          {user.status === "ACTIVE" ? "Zablokuj" : "Odblokuj"}
                        </span>
                      </Button>
                    </div>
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
