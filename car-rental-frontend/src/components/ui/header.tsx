import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { Car, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Header() {
  const { isAuthenticated, roles, logout } = useAuth();
  const { t, i18n } = useTranslation();

  const isAdmin = roles.includes("ROLE_ADMIN");
  const isUser = roles.includes("ROLE_USER");

  const currentLang = i18n.language.startsWith("pl") ? "pl" : "en";

  const toggleLanguage = () => {
    const newLang = currentLang === "pl" ? "en" : "pl";
    i18n.changeLanguage(newLang);
  };

  return (
    <header className="border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Car className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">{t("app.title")}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/cars"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            {t("nav.cars")}
          </Link>

          {isUser && (
            <Link
              to="/dashboard"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t("nav.dashboard")}
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/admin"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t("nav.admin")}
            </Link>
          )}

          <Link
            to="/about"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            {t("nav.about")}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            title={currentLang === "pl" ? t("lang.toEn") : t("lang.toPl")}
            className="flex items-center justify-center gap-2 w-16 h-10 bg-transparent"
          >
            <Globe className="h-4 w-4" />
            <span className="font-semibold text-sm">
              {currentLang.toUpperCase()}
            </span>
          </Button>

          {!isAuthenticated && (
            <>
              <Button variant="ghost" asChild>
                <Link to="/login">{t("auth.login")}</Link>
              </Button>
              <Button asChild>
                <Link to="/register">{t("auth.register")}</Link>
              </Button>
            </>
          )}

          {isAuthenticated && (
            <Button variant="destructive" onClick={logout}>
              {t("auth.logout")}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
