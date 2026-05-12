"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Fuel, Gauge, Calendar, Check } from "lucide-react";
import type { Car } from "@/pages/CarDetailPage";

export function CarDetails({ car }: { car: Car }) {
  const [selectedImage, setSelectedImage] = useState(0);
  useEffect(() => {
    setSelectedImage(0);
  }, [car]);
  const galleryImages =
    car.images && car.images.length > 0 ? car.images : [car.image];
  const mainImage = galleryImages[selectedImage] || "/placeholder.svg";
  return (
    <div className="space-y-6">
      {/* Image Gallery */}
      <Card className="overflow-hidden">
        <div className="relative h-96 bg-muted">
          <img
            src={mainImage}
            alt={car.name}
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-4 left-4">{car.category}</Badge>
        </div>
        <CardContent className="p-4">
          <div className="flex gap-2">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`relative h-20 w-20 rounded-md overflow-hidden border-2 transition-colors ${
                  selectedImage === idx
                    ? "border-primary"
                    : "border-transparent"
                }`}
              >
                <img
                  src={img || "/placeholder.svg"}
                  alt={`${car.name} ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Car Info */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{car.name}</h1>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">{car.price} zł</p>
              <p className="text-sm text-muted-foreground">za dzień</p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">{car.description}</p>

          {/* Specifications */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Pasażerowie</p>
                <p className="font-semibold">{car.passengers}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
              <Gauge className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Skrzynia</p>
                <p className="font-semibold text-sm">{car.transmission}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
              <Fuel className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Paliwo</p>
                <p className="font-semibold text-sm">{car.fuel}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Rok</p>
                <p className="font-semibold">{car.year}</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Wyposażenie</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {car.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
