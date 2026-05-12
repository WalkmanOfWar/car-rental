/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, Mail, Lock, Phone, AlertCircle } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { apiPublic } from "@/api/axios";

const phonePL = /^(?:\+48\s?)?(?:\d{3}[\s-]?\d{3}[\s-]?\d{3})$/;

const RegisterSchema = z
  .object({
    name: z.string().min(3, "Podaj pełne imię i nazwisko (min. 3 znaki)"),
    email: z.string().email("Podaj poprawny adres email"),
    phone: z
      .string()
      .regex(phonePL, "Podaj numer w formacie +48 123 456 789 lub 123-456-789"),
    password: z
      .string()
      .min(8, "Hasło musi mieć co najmniej 8 znaków")
      .regex(/[A-Z]/, "Dodaj co najmniej 1 wielką literę")
      .regex(/[a-z]/, "Dodaj co najmniej 1 małą literę")
      .regex(/\d/, "Dodaj co najmniej 1 cyfrę"),
    confirmPassword: z.string(),
    status: z.enum(["ACTIVE", "INACTIVE"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Hasła nie są identyczne",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof RegisterSchema>;

export function RegisterForm() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      status: "ACTIVE",
    },
    mode: "onTouched",
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError("");

    if (!captchaToken) {
      setServerError("Potwierdź, że nie jesteś robotem.");
      return;
    }

    try {
      const payload = {
        name: values.name,
        email: values.email,
        telephone: values.phone,
        password: values.password,
        captchaToken: captchaToken,
        status: values.status,
      };

      const res = await apiPublic.post("/api/auth/register", payload);

      if (res.status === 201 || res.status === 200) {
        reset();
        setCaptchaToken(null);
        navigate("/login");
      }
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ??
        "Nie udało się utworzyć konta — spróbuj ponownie";

      setServerError(msg);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardContent className="pt-6 space-y-4">
          {serverError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          {/* Imię i nazwisko */}
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Imię i nazwisko
            </Label>
            <Input
              id="name"
              placeholder="Jan Kowalski"
              {...register("name")}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="twoj@email.com"
              autoComplete="email"
              {...register("email")}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          {/* Telefon */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Telefon
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+48 123 456 789"
              autoComplete="tel"
              {...register("phone")}
              aria-invalid={!!errors.phone}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone.message}</p>
            )}
          </div>

          {/* Hasło */}
          <div className="space-y-2">
            <Label htmlFor="password" className="flex items-center gap-2">
              <Lock className="h-4 w-4" />
              Hasło
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              {...register("password")}
              aria-invalid={!!errors.password}
            />
            {errors.password && (
              <p className="text-sm text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Potwierdź hasło */}
          <div className="space-y-2">
            <Label
              htmlFor="confirmPassword"
              className="flex items-center gap-2"
            >
              <Lock className="h-4 w-4" />
              Potwierdź hasło
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              {...register("confirmPassword")}
              aria-invalid={!!errors.confirmPassword}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-destructive">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="flex justify-center mt-4">
            <ReCAPTCHA
              sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
              onChange={(token) => setCaptchaToken(token)}
            />
          </div>

          {/* Regulamin / Polityka */}
          <div className="text-sm flex items-start gap-2">
            <label htmlFor="termsAccepted" className="text-muted-foreground">
              Rejestrując się, akceptujesz nasz{" "}
              <a
                href="https://p.lodz.pl/studenci/dokumenty/regulamin-studiow-w-pl"
                className="text-primary hover:underline"
              >
                Regulamin
              </a>{" "}
              i{" "}
              <a
                href="https://p.lodz.pl/polityka-prywatnosci"
                className="text-primary hover:underline"
              >
                Politykę Prywatności
              </a>
              .
            </label>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Tworzenie konta..." : "Utwórz konto"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
