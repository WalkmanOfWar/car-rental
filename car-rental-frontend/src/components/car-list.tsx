import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Fuel, Gauge } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";
import { useEffect, useState } from "react";
import { apiPublic } from "@/api/axios";

// const cars = [
//   {
//     id: 1,
//     name: "Toyota Corolla",
//     category: "Sedan",
//     price: 150,
//     image: toyotaCorolla,
//     passengers: 5,
//     transmission: "Automatyczna",
//     fuel: "Benzyna",
//   },
//   {
//     id: 2,
//     name: "BMW X5",
//     category: "SUV",
//     price: 350,
//     image: bmwX5,
//     passengers: 7,
//     transmission: "Automatyczna",
//     fuel: "Diesel",
//   },
//   {
//     id: 3,
//     name: "Mercedes C-Class",
//     category: "Premium",
//     price: 280,
//     image: mercedesCClass,
//     passengers: 5,
//     transmission: "Automatyczna",
//     fuel: "Benzyna",
//   },
//   {
//     id: 5,
//     name: "Audi A6",
//     category: "Premium",
//     price: 320,
//     image: audiA6,
//     passengers: 5,
//     transmission: "Automatyczna",
//     fuel: "Diesel",
//   },
//   {
//     id: 6,
//     name: "Ford Focus",
//     category: "Sedan",
//     price: 130,
//     image: fordFocus,
//     passengers: 5,
//     transmission: "Automatyczna",
//     fuel: "Benzyna",
//   },
//   {
//     id: 7,
//     name: "Skoda Octavia",
//     category: "Kombi",
//     price: 140,
//     image: skodaOctavia,
//     passengers: 5,
//     transmission: "Automatyczna",
//     fuel: "Diesel",
//   },
//   {
//     id: 8,
//     name: "Tesla Model 3",
//     category: "Premium",
//     price: 380,
//     image: teslaModel3,
//     passengers: 5,
//     transmission: "Automatyczna",
//     fuel: "Elektryczny",
//   },
// ];

interface CarListItem {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  passengers: number;
  transmission: string;
  fuel: string;
}

export function CarList() {
  const [cars, setCars] = useState<CarListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiPublic.get<CarListItem[]>("/api/cars");
        setCars(res.data);
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  if (loading) return <p>Ładowanie samochodów...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          {cars.length} samochodów dostępnych
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <Card
            key={car.id}
            className="overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="relative h-48 bg-muted">
              <img
                src={car.image || "/placeholder.svg"}
                alt={car.name}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-4 right-4">{car.category}</Badge>
            </div>

            <CardContent className="p-6">
              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-1">{car.name}</h3>
              </div>

              <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{car.passengers}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Gauge className="h-4 w-4" />
                  <span className="text-xs">{car.transmission}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Fuel className="h-4 w-4" />
                  <span className="text-xs">{car.fuel}</span>
                </div>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0 flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{car.price} zł</p>
                <p className="text-sm text-muted-foreground">za dzień</p>
              </div>
              <Button asChild>
                <Link to={`/cars/${car.id}`}>Zobacz szczegóły</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
