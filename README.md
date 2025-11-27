# NestJS OAuth2 Boilerplate

Boilerplate NestJS avec authentification Google OAuth2, TypeORM et PostgreSQL.

## Structure du Projet

```
src/
├── routes/
│   ├── auth/          # Module d'authentification OAuth2
│   │   ├── strategies/  # Stratégies Passport (Google, JWT)
│   │   ├── guards/      # Guards d'authentification
│   │   ├── dtos/        # DTOs pour l'authentification
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── user/          # Module utilisateur
│   │   ├── entities/    # Entité User
│   │   ├── dtos/        # DTOs pour User
│   │   ├── mapper/      # Mappers pour User
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   └── user.module.ts
│   └── profile/       # Module profil
│       ├── entities/    # Entité Profile
│       ├── dtos/        # DTOs pour Profile
│       ├── mapper/      # Mappers pour Profile
│       ├── profile.controller.ts
│       ├── profile.service.ts
│       └── profile.module.ts
└── app.module.ts
```

## Entités

### User
- `id` (UUID)
- `email` (unique)
- `password` (nullable pour OAuth)
- `googleId` (unique, nullable)
- `refreshToken` (nullable)
- `isActive` (boolean)
- `profile` (relation OneToOne avec Profile)

### Profile
- `id` (UUID)
- `firstName` (nullable)
- `lastName` (nullable)
- `username` (unique, nullable)
- `avatarUrl` (nullable)
- `user` (relation OneToOne avec User)

## Configuration

### 1. Obtenir les credentials Google OAuth2

1. Aller sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créer un nouveau projet ou sélectionner un projet existant
3. Activer l'API "Google+ API"
4. Créer des credentials OAuth 2.0:
   - Type: Web application
   - Authorized redirect URIs: `http://localhost:3000/auth/google/callback`
5. Copier le Client ID et Client Secret

### 2. Configuration des variables d'environnement

Modifier le fichier `.env` à la racine du projet:

```env
# Google OAuth2
GOOGLE_CLIENT_ID=votre_client_id_google
GOOGLE_CLIENT_SECRET=votre_client_secret_google
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

# JWT
JWT_SECRET=votre_secret_jwt_securise
JWT_EXPIRATION=7d

# Database (déjà configuré pour Docker)
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=nest_db
```

### 3. Lancer le projet avec Docker

```bash
docker-compose up -d --build
```

Cela va démarrer:
- Application NestJS sur `http://localhost:3000`
- PostgreSQL sur `localhost:5432`
- pgAdmin sur `http://localhost:5050` (email: admin@admin.com, password: admin)

## Routes API

### Authentification

#### Login avec Google
```
GET /auth/google
```
Redirige vers la page de connexion Google.

#### Callback Google
```
GET /auth/google/callback
```
Callback après authentification Google. Retourne:
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "isActive": true
  },
  "accessToken": "jwt_token"
}
```

#### Obtenir le profil utilisateur actuel
```
GET /auth/me
Authorization: Bearer {token}
```

### Users (CRUD)

Toutes les routes users nécessitent un token JWT:

```
GET    /users           # Liste tous les utilisateurs
GET    /users/:id       # Obtenir un utilisateur
POST   /users           # Créer un utilisateur
PATCH  /users/:id       # Mettre à jour un utilisateur
DELETE /users/:id       # Supprimer un utilisateur
```

### Profiles (CRUD)

Toutes les routes profiles nécessitent un token JWT:

```
GET    /profiles        # Liste tous les profils
GET    /profiles/me     # Obtenir mon profil
GET    /profiles/:id    # Obtenir un profil
POST   /profiles        # Créer un profil
PATCH  /profiles/:id    # Mettre à jour un profil
DELETE /profiles/:id    # Supprimer un profil
```

## Flux d'authentification

### Register avec Google

1. L'utilisateur clique sur "Login with Google"
2. Redirection vers `GET /auth/google`
3. L'utilisateur s'authentifie sur Google
4. Google redirige vers `GET /auth/google/callback`
5. Le système:
   - Vérifie si l'utilisateur existe (par googleId ou email)
   - Si non, crée un nouvel utilisateur et un profil vide
   - Si oui, met à jour le refreshToken
6. Retourne un JWT access token et les données utilisateur
7. Le profil peut être complété plus tard via `PATCH /profiles/:id`

### Login avec Google

Même flux que le register. Si l'utilisateur existe déjà, il est simplement authentifié.

## Développement

### Installation locale

```bash
npm install
```

### Lancer en mode dev (sans Docker)

1. Assurer que PostgreSQL est installé et en cours d'exécution
2. Modifier les variables d'environnement dans `.env`
3. Lancer:

```bash
npm run start:dev
```

### Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Structure de données

### Exemple de création de profil

Après authentification, compléter le profil:

```bash
PATCH /profiles/{profileId}
Authorization: Bearer {token}

{
  "firstName": "John",
  "lastName": "Doe",
  "username": "johndoe"
}
```

## Technologies utilisées

- **NestJS** - Framework Node.js
- **TypeORM** - ORM pour TypeScript
- **PostgreSQL** - Base de données
- **Passport** - Authentification middleware
- **JWT** - JSON Web Tokens
- **Google OAuth2** - Authentification Google
- **Docker** - Containerization
- **class-validator** - Validation des DTOs
- **class-transformer** - Transformation des objets

## Notes

- Le mode `synchronize: true` de TypeORM est activé en développement pour créer automatiquement les tables. **À DÉSACTIVER EN PRODUCTION**.
- Les credentials Google OAuth2 doivent être configurés dans le fichier `.env` avant de lancer l'application.
- Un profil vide est automatiquement créé lors de l'inscription avec Google.
- Les usernames doivent être uniques.
