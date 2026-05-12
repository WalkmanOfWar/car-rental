import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Calendar, Users, DollarSign } from "lucide-react";

const stats = [
  {
    title: "Całkowity przychód",
    value: "125,430 zł",
    icon: DollarSign,
  },
  {
    title: "Aktywne rezerwacje",
    value: "24",
    icon: Calendar,
  },
  {
    title: "Dostępne samochody",
    value: "18",
    icon: Car,
  },
  {
    title: "Zarejestrowani użytkownicy",
    value: "342",
    icon: Users,
  },
];

const recentActivity = [
  {
    id: 1,
    user: "Jan Kowalski",
    action: "Zarezerwował BMW X5",
    time: "5 min temu",
  },
  {
    id: 2,
    user: "Anna Nowak",
    action: "Zwróciła Mercedes C-Class",
    time: "15 min temu",
  },
  {
    id: 3,
    user: "Mariusz Wiśnik",
    action: "Anulował rezerwację Audi A6",
    time: "1 godz. temu",
  },
  {
    id: 4,
    user: "Maria Kowalczyk",
    action: "Zarejestrowała się",
    time: "2 godz. temu",
  },
];

export function AdminStats() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Ostatnia aktywność</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{activity.user}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.action}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popularne samochody</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "BMW X5", bookings: 45, revenue: "22,500 zł" },
                {
                  name: "Mercedes C-Class",
                  bookings: 38,
                  revenue: "17,100 zł",
                },
                { name: "Audi A6", bookings: 32, revenue: "14,400 zł" },
                { name: "Toyota Corolla", bookings: 28, revenue: "8,400 zł" },
              ].map((car, index) => (
                <div
                  key={car.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{car.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {car.bookings} rezerwacji
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold">{car.revenue}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
