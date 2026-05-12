import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { ArrowRight, Award, Car, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                {t("home.heroTitle")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance leading-relaxed">
                {t("home.heroSubtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg">
                  <Link to="/cars">
                    {t("home.heroBrowseCars")}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg bg-transparent"
                >
                  <Link to="/register">{t("home.heroRegister")}</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px]">
              <img
                src="images/black-bmw-x5.png"
                alt="BMW X5"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("home.whyTitle")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("home.whySubtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Car className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.whyWideChoiceTitle")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("home.whyWideChoiceText")}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.whySafetyTitle")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("home.whySafetyText")}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.whySupportTitle")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("home.whySupportText")}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.whyPriceTitle")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("home.whyPriceText")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("home.howTitle")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("home.howSubtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.step1Title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("home.step1Text")}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.step2Title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("home.step2Text")}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {t("home.step3Title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("home.step3Text")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 CarRent. {t("home.footerText")}</p>
        </div>
      </footer>
    </div>
  );
}
