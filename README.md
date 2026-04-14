#  TravelShare

Applicazione fullstack per la condivisione di esperienze di viaggio.

##  Descrizione

TravelShare è una piattaforma che permette agli utenti di:

- Registrarsi e autenticarsi
- Creare e visualizzare post di viaggio
- Commentare e mettere like
- Interagire con altri utenti

Il progetto è composto da:

- Backend (Laravel API)
-  Frontend (React SPA)

---

##  Tecnologie utilizzate

### Backend
- Laravel 12
- PHP 8.2
- PostgreSQL
- Laravel Sanctum

### Frontend
- React 19
- Vite
- TypeScript
- Tailwind CSS
- React Query
- Axios
- Zustand

---

##  Struttura del progetto

TRAVEL-SHARE/
├── travel-share-backend/
├── travel-share-frontend/


##  Setup progetto

###  Backend

```
cd travel-share-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve

```

Backend disponibile su:
http://localhost:8000


### Frontend

```
cd travel-share-frontend
npm install

```

Crea file .env:
VITE_BACKEND_URL=http://localhost:8000

Avvia:

```
npm run dev

```

Frontend disponibile su:

http://localhost:5173
