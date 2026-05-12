import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="max-w-md text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 flex items-center justify-center rounded-full bg-muted">
            <SearchX className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>

        <h1 className="text-3xl font-semibold">404 – Strona nie istnieje</h1>

        <p className="text-muted-foreground">
          Wygląda na to, że ta strona nie jest dostępna. Upewnij się, że adres
          jest poprawny.
        </p>

        <div className="flex justify-center mt-6">
          <Button asChild>
            <Link to="/">Powrót na stronę główną</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
