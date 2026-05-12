import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

export default function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-md rounded-lg border bg-background p-8 shadow-sm text-center space-y-4">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
        </div>

        <h1 className="text-2xl font-semibold">Brak uprawnień</h1>
        <p className="text-muted-foreground">
          Nie masz uprawnień, aby zobaczyć tę stronę. Jeśli uważasz, że to błąd,
          skontaktuj się z administratorem systemu.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Wróć
          </Button>
          <Button asChild>
            <Link to="/">Przejdź na stronę główną</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
