import { BookingHistory } from "@/components/booking-history";
import { MyBookings } from "@/components/my-bookings";
import { MyProfile } from "@/components/my-profile";
import { Header } from "@/components/ui/header";
import { Tabs, TabsTrigger, TabsList, TabsContent } from "@/components/ui/tabs";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance">Mój Panel</h1>
          <p className="text-muted-foreground mt-2">
            Zarządzaj swoimi rezerwacjami i profilem
          </p>
        </div>

        <Tabs defaultValue="bookings" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="bookings">Rezerwacje</TabsTrigger>
            <TabsTrigger value="history">Historia</TabsTrigger>
            <TabsTrigger value="profile">Profil</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="mt-6">
            <MyBookings />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <BookingHistory />
          </TabsContent>
          <TabsContent value="profile" className="mt-6">
            <MyProfile />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
