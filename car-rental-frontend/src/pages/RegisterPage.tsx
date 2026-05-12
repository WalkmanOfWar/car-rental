import { Header } from "@/components/ui/header";
import { RegisterForm } from "@/components/register-form";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Utwórz konto</h1>
            <p className="text-muted-foreground">
              Dołącz do nas i zacznij wynajmować samochody
            </p>
          </div>
          <RegisterForm />
          <p className="text-center text-sm text-muted-foreground mt-6">
            Masz już konto?{" "}
            <Link
              to="/login"
              className="text-primary hover:underline font-medium"
            >
              Zaloguj się
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
