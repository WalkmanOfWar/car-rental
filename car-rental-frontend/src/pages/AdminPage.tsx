import { ManageBookings } from "@/components/manage-bookings";
import { ManageCars } from "@/components/manage-cars";
import { ManageUsers } from "@/components/manage-users";
import { Header } from "@/components/ui/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance">
            Panel Administratora
          </h1>
          <p className="text-muted-foreground mt-2">
            Zarządzaj flotą, rezerwacjami i użytkownikami
          </p>
        </div>

        <Tabs defaultValue="cars" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="cars">Samochody</TabsTrigger>
            <TabsTrigger value="bookings">Rezerwacje</TabsTrigger>
            <TabsTrigger value="users">Użytkownicy</TabsTrigger>
          </TabsList>
          <TabsContent value="cars" className="mt-6">
            <ManageCars />
          </TabsContent>
          <TabsContent value="bookings" className="mt-6">
            <ManageBookings />
          </TabsContent>
          <TabsContent value="users" className="mt-6">
            <ManageUsers />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
