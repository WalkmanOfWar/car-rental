/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { apiPublic } from "@/api/axios";

type Status = "idle" | "loading" | "success" | "error";

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Potrzebny bo strict mode odpala dwa razy use effect w dev
  const ranRef = useRef(false);

  useEffect(() => {
    if (ranRef.current) return; // drugi raz: nic nie rób
    ranRef.current = true;

    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Brak tokenu w linku weryfikacyjnym.");
      return;
    }

    const verify = async () => {
      setStatus("loading");
      try {
        const res = await apiPublic.get("/api/auth/verify", {
          // patrz poniżej
          params: { token },
        });

        setStatus("success");
        setMessage(res.data?.message ?? "Konto zostało aktywowane.");
      } catch (err: any) {
        setStatus("error");
        const backendMsg =
          err?.response?.data?.message ?? "Link jest nieprawidłowy lub wygasł.";
        setMessage(backendMsg);
      }
    };

    void verify();
  }, [searchParams]);

  const goToLogin = () => navigate("/login");
  const goToRegister = () => navigate("/register");

  const isLoading = status === "loading";
  const isSuccess = status === "success";
  const isError = status === "error";

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
      <Card className="max-w-md w-full shadow-xl">
        <CardContent className="pt-6 text-center space-y-4">
          {isLoading && (
            <>
              <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary" />
              <h1 className="text-xl font-semibold">
                Trwa weryfikacja adresu e-mail…
              </h1>
              <p className="text-sm text-muted-foreground">
                Prosimy o chwilę cierpliwości.
              </p>
            </>
          )}

          {isSuccess && (
            <>
              <CheckCircle2 className="h-12 w-12 mx-auto text-emerald-500" />
              <h1 className="text-xl font-semibold">
                E-mail został potwierdzony 🎉
              </h1>
              <p className="text-sm text-muted-foreground">{message}</p>
            </>
          )}

          {isError && (
            <>
              <XCircle className="h-12 w-12 mx-auto text-red-500" />
              <h1 className="text-xl font-semibold">
                Nie udało się zweryfikować
              </h1>
              <p className="text-sm text-muted-foreground">{message}</p>
            </>
          )}
        </CardContent>

        <CardFooter className="flex justify-center gap-3 pb-6">
          {isSuccess && (
            <Button onClick={goToLogin} size="lg">
              Przejdź do logowania
            </Button>
          )}
          {isError && (
            <Button variant="outline" onClick={goToRegister} size="lg">
              Wróć do rejestracji
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
