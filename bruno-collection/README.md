# Collection Bruno - NestJS OAuth API

Collection complète de toutes les routes API pour tester l'application.

## Installation de Bruno

Si vous n'avez pas encore Bruno, téléchargez-le depuis:
- Site officiel: https://www.usebruno.com/
- GitHub: https://github.com/usebruno/bruno

## Importer la collection

1. Ouvrez Bruno
2. Cliquez sur "Open Collection"
3. Sélectionnez le dossier `bruno-collection`
4. La collection sera chargée avec toutes les routes

## Configuration de l'environnement

1. Dans Bruno, sélectionnez l'environnement "Local"
2. Les variables sont:
   - `baseUrl`: http://localhost:3000
   - `accessToken`: Votre token JWT (à récupérer après login)

## Workflow de test

### 1. Authentification Google

1. **Ouvrir dans le navigateur**: `http://localhost:3000/auth/google`
2. Vous serez redirigé vers Google pour vous connecter
3. Après authentification, copiez le `accessToken` de la réponse
4. Dans Bruno, collez le token dans l'environnement Local (`accessToken`)

### 2. Tester les routes protégées

Une fois authentifié, vous pouvez tester:

#### Auth
- ✅ **Get Me** - Vos informations utilisateur

#### Users
- ✅ **Get All Users** - Liste de tous les utilisateurs
- ✅ **Get User By ID** - Un utilisateur spécifique (remplacer `USER_ID_HERE`)
- ✅ **Create User** - Créer un utilisateur
- ✅ **Update User** - Modifier un utilisateur
- ✅ **Delete User** - Supprimer un utilisateur

#### Profiles
- ✅ **Get All Profiles** - Liste de tous les profils
- ✅ **Get My Profile** - Votre profil
- ✅ **Get Profile By ID** - Un profil spécifique (remplacer `PROFILE_ID_HERE`)
- ✅ **Create Profile** - Créer un profil
- ✅ **Update Profile** - Modifier un profil (compléter les informations)
- ✅ **Delete Profile** - Supprimer un profil

## Structure de la collection

```
bruno-collection/
├── Auth/
│   ├── Google Login.bru
│   └── Get Me.bru
├── Users/
│   ├── Get All Users.bru
│   ├── Get User By ID.bru
│   ├── Create User.bru
│   ├── Update User.bru
│   └── Delete User.bru
├── Profiles/
│   ├── Get All Profiles.bru
│   ├── Get My Profile.bru
│   ├── Get Profile By ID.bru
│   ├── Create Profile.bru
│   ├── Update Profile.bru
│   └── Delete Profile.bru
└── environments/
    └── Local.bru
```

## Exemples de requêtes

### Créer un profil
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "username": "johndoe",
  "avatarUrl": "https://example.com/avatar.jpg"
}
```

### Modifier un profil
```json
{
  "firstName": "Jane",
  "username": "janedoe"
}
```

### Créer un utilisateur
```json
{
  "email": "newuser@example.com",
  "password": "securePassword123"
}
```

## Notes importantes

- 🔐 Toutes les routes sauf `/auth/google` nécessitent un JWT token
- 📝 Les champs marqués avec `:id` doivent être remplacés par des IDs valides
- ✨ Les profils sont automatiquement créés lors du login Google
- 🔄 Utilisez "Update Profile" pour compléter les informations après login
