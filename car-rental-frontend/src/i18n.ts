import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  pl: {
    translation: {
      app: { title: "CarRent" },
      nav: {
        cars: "Samochody",
        dashboard: "Mój Panel",
        admin: "Panel Admin",
        about: "O nas",
      },
      auth: {
        login: "Zaloguj się",
        register: "Zarejestruj się",
        logout: "Wyloguj",
      },
      lang: {
        toEn: "Switch to English",
        toPl: "Przełącz na Polski",
      },
      home: {
        heroTitle: "Wynajmij samochód swoich marzeń",
        heroSubtitle:
          "Najlepsza wypożyczalnia samochodów w Polsce. Szeroki wybór, konkurencyjne ceny i doskonała obsługa.",
        heroBrowseCars: "Przeglądaj samochody",
        heroRegister: "Zarejestruj się",
        whyTitle: "Dlaczego my?",
        whySubtitle: "Twoja satysfakcja jest naszym priorytetem",
        whyWideChoiceTitle: "Szeroki wybór",
        whyWideChoiceText: "Ponad 100 modeli samochodów różnych marek i klas",
        whySafetyTitle: "Bezpieczeństwo",
        whySafetyText: "Pełne ubezpieczenie AC i OC w cenie wynajmu",
        whySupportTitle: "24/7 Wsparcie",
        whySupportText: "Pomoc techniczna dostępna przez całą dobę",
        whyPriceTitle: "Najlepsza cena",
        whyPriceText: "Gwarancja najniższej ceny na rynku",
        howTitle: "Jak to działa?",
        howSubtitle: "Wypożycz samochód w 3 prostych krokach",
        step1Title: "Wybierz samochód",
        step1Text:
          "Przeglądaj naszą ofertę i wybierz samochód idealny dla Ciebie",
        step2Title: "Zarezerwuj online",
        step2Text: "Wypełnij formularz rezerwacji i dokonaj płatności online",
        step3Title: "Odbierz i jedź",
        step3Text: "Odbierz samochód w wybranej lokalizacji i ciesz się jazdą",
        footerText: "Wszystkie prawa zastrzeżone.",
      },
      about: {
        title: "O CarRent",
        heroText:
          "Jesteśmy wiodącą wypożyczalnią samochodów w Polsce, oferującą najwyższej jakości usługi od 2010 roku. Nasza misja to zapewnienie naszym klientom wygodnego, bezpiecznego i przystępnego cenowo transportu.",

        statsYears: "Lat doświadczenia",
        statsCars: "Samochodów w flocie",
        statsClients: "Zadowolonych klientów",
        statsLocations: "Lokalizacji w Polsce",

        missionTitle: "Nasza Misja",
        missionText:
          "Dostarczamy naszym klientom najwyższej jakości usługi wynajmu samochodów, łącząc nowoczesną flotę z doskonałą obsługą klienta. Stawiamy na transparentność, bezpieczeństwo i satysfakcję każdego klienta.",

        visionTitle: "Nasza Wizja",
        visionText:
          "Dążymy do bycia numerem jeden w branży wynajmu samochodów w Polsce, oferując innowacyjne rozwiązania i ekologiczne pojazdy. Chcemy, aby każda podróż z nami była niezapomnianym doświadczeniem.",

        valuesTitle: "Nasze Wartości",
        valuesSubtitle:
          "Kierujemy się wartościami, które sprawiają, że jesteśmy liderem w branży",

        valueSafetyTitle: "Bezpieczeństwo",
        valueSafetyText:
          "Wszystkie nasze pojazdy są regularnie serwisowane i ubezpieczone. Twoje bezpieczeństwo jest naszym priorytetem.",

        valueAvailabilityTitle: "Dostępność 24/7",
        valueAvailabilityText:
          "Nasz zespół jest dostępny przez całą dobę, aby pomóc Ci w każdej sytuacji. Jesteśmy tu dla Ciebie zawsze.",

        valueSatisfactionTitle: "Satysfakcja Klienta",
        valueSatisfactionText:
          "Stawiamy na indywidualne podejście i najwyższą jakość obsługi każdego klienta.",

        whyTitle: "Dlaczego CarRent?",
        whyFleetTitle: "Nowoczesna Flota",
        whyFleetText:
          "Oferujemy najnowsze modele samochodów od renomowanych producentów. Każdy pojazd jest wyposażony w nowoczesne systemy bezpieczeństwa i komfortu.",

        whyPricesTitle: "Przejrzyste Ceny",
        whyPricesText:
          "Bez ukrytych kosztów i dodatkowych opłat. To, co widzisz, to to, co płacisz. Oferujemy konkurencyjne ceny i elastyczne warunki wynajmu.",

        whyServiceTitle: "Profesjonalna Obsługa",
        whyServiceText:
          "Nasz doświadczony zespół pomoże Ci wybrać idealny samochód i odpowie na wszystkie pytania. Stawiamy na indywidualne podejście do każdego klienta.",

        ctaTitle: "Gotowy na przygodę?",
        ctaText:
          "Dołącz do tysięcy zadowolonych klientów i wypożycz samochód już dziś.",
        ctaBrowse: "Przeglądaj Samochody",
      },
    },
  },
  en: {
    translation: {
      app: { title: "CarRent" },
      nav: {
        cars: "Cars",
        dashboard: "My Dashboard",
        admin: "Admin Panel",
        about: "About",
      },
      auth: {
        login: "Log in",
        register: "Sign up",
        logout: "Log out",
      },
      lang: {
        toEn: "Switch to English",
        toPl: "Switch to Polish",
      },
      home: {
        heroTitle: "Rent the car of your dreams",
        heroSubtitle:
          "The best car rental service in Poland. Wide selection, competitive prices and great service.",
        heroBrowseCars: "Browse cars",
        heroRegister: "Sign up",
        whyTitle: "Why us?",
        whySubtitle: "Your satisfaction is our priority",
        whyWideChoiceTitle: "Wide selection",
        whyWideChoiceText: "Over 100 car models of various brands and classes",
        whySafetyTitle: "Safety",
        whySafetyText: "Full AC and OC insurance included in the price",
        whySupportTitle: "24/7 support",
        whySupportText: "Technical support available around the clock",
        whyPriceTitle: "Best price",
        whyPriceText: "Best price guarantee on the market",
        howTitle: "How it works?",
        howSubtitle: "Rent a car in 3 simple steps",
        step1Title: "Choose a car",
        step1Text: "Browse our offer and pick a car perfect for you",
        step2Title: "Book online",
        step2Text: "Fill in the booking form and pay online",
        step3Title: "Pick up and drive",
        step3Text:
          "Pick up the car at the selected location and enjoy your ride",
        footerText: "All rights reserved.",
      },
      about: {
        title: "About CarRent",
        heroText:
          "We are a leading car rental company in Poland, providing top-quality services since 2010. Our mission is to offer our customers convenient, safe and affordable transportation.",

        statsYears: "Years of experience",
        statsCars: "Cars in the fleet",
        statsClients: "Satisfied customers",
        statsLocations: "Locations in Poland",

        missionTitle: "Our Mission",
        missionText:
          "We provide our customers with top-quality car rental services, combining a modern fleet with excellent customer care. We focus on transparency, safety and full satisfaction.",

        visionTitle: "Our Vision",
        visionText:
          "We strive to become the number one car rental company in Poland, offering innovative solutions and eco-friendly vehicles. We want every trip with us to be an unforgettable experience.",

        valuesTitle: "Our Values",
        valuesSubtitle:
          "We follow values that make us a leader in the industry",

        valueSafetyTitle: "Safety",
        valueSafetyText:
          "All our vehicles are regularly serviced and insured. Your safety is our top priority.",

        valueAvailabilityTitle: "24/7 Availability",
        valueAvailabilityText:
          "Our team is available 24/7 to assist you in any situation.",

        valueSatisfactionTitle: "Customer Satisfaction",
        valueSatisfactionText:
          "We focus on a personalised approach and top-quality service for every customer.",

        whyTitle: "Why CarRent?",
        whyFleetTitle: "Modern Fleet",
        whyFleetText:
          "We offer the latest car models from reputable manufacturers, equipped with advanced safety and comfort systems.",

        whyPricesTitle: "Transparent Pricing",
        whyPricesText:
          "No hidden fees or additional charges. What you see is what you pay.",

        whyServiceTitle: "Professional Service",
        whyServiceText:
          "Our experienced team will help you choose the perfect car and answer all your questions.",

        ctaTitle: "Ready for an adventure?",
        ctaText: "Join thousands of satisfied customers and rent a car today.",
        ctaBrowse: "Browse Cars",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "pl", // język startowy
  fallbackLng: "pl",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
