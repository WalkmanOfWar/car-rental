# CarRent — System Wypożyczalni Samochodów

Projekt semestralny (KAPJ) realizowany w ramach studiów magisterskich na Politechnice Łózkiej. Aplikacja webowa umożliwiająca przeglądanie oferty aut, rezerwację, płatność oraz zarządzanie flotą przez administratora.

## Stos technologiczny

| Warstwa | Technologie |
|---------|-------------|
| Backend | Java 25 · Spring MVC 6.2 · Spring Security 6.5 · Spring Data JPA 3.5 · Hibernate 7.1 |
| Baza danych | PostgreSQL 16+ |
| Auth | JWT (jjwt 0.11) · BCrypt |
| Email | Jakarta Mail (SMTP) |
| PDF | iText 5.5 |
| Frontend | React 19 · TypeScript 5.9 · Vite 7 |
| UI | TailwindCSS 4 · Radix UI · shadcn/ui |
| Routing | React Router v7 |
| Walidacja | React Hook Form · Zod |
| i18n | i18next |
| Build backend | Maven (WAR) |
| Build frontend | Vite / npm |

## Funkcjonalności

### Użytkownik
- Rejestracja z weryfikacją e-mail i Google reCAPTCHA
- Logowanie JWT z opcją "zapamiętaj mnie"
- Przeglądanie i filtrowanie oferty samochodów
- Rezerwacja auta (walidacja terminów, wykrywanie nakładania się dat)
- Anulowanie nadchodzącej rezerwacji
- Płatność za rezerwację wybraną metodą płatności
- Pobieranie faktury PDF

### Administrator
- Zarządzanie flotą (CRUD samochodów, kategorie, zdjęcia, cechy)
- Podgląd wszystkich rezerwacji i użytkowników
- Statystyki systemu

## Wymagania wstępne

- **Java 25** (JDK)
- **Maven 3.9+**
- **Node.js 20+** i **npm**
- **PostgreSQL 16+**
- Serwer SMTP (np. Gmail z hasłem aplikacji)
- Klucze Google reCAPTCHA v2 (site key + secret key)

## Pierwsze uruchomienie

### 1. Baza danych

Utwórz bazę danych PostgreSQL:

```sql
CREATE DATABASE car_rental;
```

### 2. Konfiguracja backendu

```bash
cd car-rental-backend/src/main/resources
cp application.properties.example application.properties
```

Uzupełnij `application.properties` — patrz komentarze w pliku. Wymagane pola:

| Właściwość | Opis |
|-----------|------|
| `spring.datasource.*` | Dane połączenia z PostgreSQL |
| `jwt.secret` | Klucz HMAC-SHA256, min. 32 znaki |
| `spring.mail.*` | Dane konta SMTP |
| `recaptcha.secret` | Secret key z Google reCAPTCHA |
| `app.frontend-url` | URL frontendu (np. `http://localhost:5173`) |
| `cors.allowed-origins` | Dozwolone originy CORS (oddzielone przecinkami) |

### 3. Uruchomienie backendu

```bash
cd car-rental-backend
mvn clean package
# wdróż war na Tomcat 10+ lub uruchom przez embedded servlet:
mvn tomcat7:run
```

Backend nasłuchuje na `http://localhost:8080`.

### 4. Konfiguracja frontendu

```bash
cd car-rental-frontend
cp .env.example .env.local
```

Uzupełnij `.env.local`:

```env
VITE_API_URL=http://localhost:8080
VITE_RECAPTCHA_SITE_KEY=twoj_site_key
```

### 5. Uruchomienie frontendu

```bash
cd car-rental-frontend
npm install
npm run dev
```

Frontend dostępny pod `http://localhost:5173`.

## Struktura projektu

```
KAPJ-master/
├── car-rental-backend/          # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/pl/dcms/masipl/
│       ├── configuration/       # Spring Security, JWT, CORS, mail
│       ├── controller/          # REST endpoints + DTO
│       ├── domain/              # Encje JPA + enumy
│       ├── repository/          # Interfejsy Spring Data JPA
│       ├── service/             # Logika biznesowa
│       └── validator/           # Walidacja danych wejściowych
│
└── car-rental-frontend/         # React + TypeScript SPA
    ├── src/
    │   ├── api/                 # Klienty Axios (publiczny / prywatny)
    │   ├── components/          # Komponenty wielokrotnego użytku
    │   ├── context/             # AuthContext (stan JWT)
    │   ├── pages/               # Widoki stron
    │   └── routes/              # Guardy tras (RequireAuth, RequireRole)
    └── .env.example
```

## Endpointy API

| Metoda | Ścieżka | Dostęp | Opis |
|--------|---------|--------|------|
| `POST` | `/api/auth/register` | Publiczny | Rejestracja |
| `GET` | `/api/auth/verify` | Publiczny | Weryfikacja e-mail |
| `POST` | `/api/auth/login` | Publiczny | Logowanie → JWT |
| `GET` | `/api/cars` | Publiczny | Lista samochodów |
| `GET` | `/api/cars/{id}` | Publiczny | Szczegóły samochodu |
| `POST` | `/api/bookings` | Zalogowany | Utwórz rezerwację |
| `GET` | `/api/bookings/my` | Zalogowany | Moje rezerwacje |
| `POST` | `/api/bookings/{id}/cancel` | Zalogowany | Anuluj rezerwację |
| `POST` | `/api/bookings/{id}/pay` | Zalogowany | Opłać rezerwację |
| `GET` | `/api/bookings/{id}/invoice` | Właściciel / Admin | Pobierz fakturę PDF |
| `GET` | `/api/admin/**` | Admin | Zarządzanie systemem |

## Licencja

Projekt edukacyjny — brak licencji komercyjnej.
