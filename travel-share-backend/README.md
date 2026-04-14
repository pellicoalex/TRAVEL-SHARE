#  TravelShare Backend

Backend API sviluppato con **Laravel 12** per la gestione dell'applicazione TravelShare.

##  Descrizione

Il backend gestisce:
- Autenticazione utenti (Laravel Sanctum)
- CRUD dei post di viaggio
- Commenti e like
- Relazioni tra utenti e contenuti
- API REST per il frontend React

---

##  Tecnologie

- PHP 8.2+
- Laravel 12
- Laravel Sanctum (autenticazione)
- PostgreSQL
- Eloquent ORM

---

##  Installazione

Clona il progetto:

```bash
git clone https://github.com/pellicoalex/TRAVEL-SHARE.git
cd backend
composer install
cp .env.example .env
php artisan key:generate

```


##  Configurazione Database

Modifica il file .env

```
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=travel_share
DB_USERNAME=your_username
DB_PASSWORD=your_password

```

##  Migrazioni

```
php artisan migrate

```

##  Avvio Server

```
php artisan serve

```

il backend sarà disponibile su http://localhost:8000