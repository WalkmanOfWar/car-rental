import { BookingForm } from "@/components/booking-form";
import { CarDetails } from "@/components/car-details";
import { Header } from "@/components/ui/header";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiPublic } from "@/api/axios";

export interface Car {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  passengers: number;
  transmission: string;
  fuel: string;
  year: number;
  description: string;
  features: string[];
  images: string[];
}

export default function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const res = await apiPublic.get<Car>(`api/cars/${id}`);
        setCar(res.data);
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-8">Ładowanie...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">{car && <CarDetails car={car} />}</div>
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              {car && <BookingForm car={car} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
