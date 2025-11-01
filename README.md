# Simply Frontend

Application React moderne pour la gestion de contenu et la modération, construite avec Vite, TypeScript, et TailwindCSS.

## 🎨 Charte Graphique

### Thème et Couleurs

Nous utilisons DaisyUI avec le thème "night" comme base, enrichi de couleurs personnalisées :

```css
/* Couleurs principales */
- Fond principal: bg-gray-900
- Fond secondaire: bg-gray-800
- Accent primaire: text-cyan-400
- Text principal: text-white
- Text secondaire: text-gray-200
```

### Composants UI Communs

#### Boutons
```jsx
// Bouton primaire
<button className="btn btn-soft btn-primary btn-block">
  Action Principale
</button>

// Bouton avec icône
<button className="btn btn-ghost btn-circle">
  <IconComponent />
</button>
```

#### Cards
```jsx
<div className="bg-gray-800 p-6 rounded-sm shadow-lg">
  {/* Contenu */}
</div>
```

#### Inputs
```jsx
<input
  className="input w-full px-4 py-2 rounded-sm bg-night 
             text-gray-800 placeholder-gray-400 
             focus:outline-none focus:ring-2 focus:ring-cyan-400"
/>
```

## 📱 Fonctionnalités Principales

### 1. Authentification (`/pages/LoginPage.tsx`)
- Système de connexion sécurisé
- Gestion des tokens JWT
- Protection des routes

### 2. Dashboard (`/pages/DashboardPage.tsx`)
- Vue d'ensemble des statistiques
- Graphiques de performance
- KPIs en temps réel

### 3. Gestion des Messages (`/pages/MessagePage.tsx`)
- Chat en temps réel
- Modération des messages
- Fil de discussion
- Détails des conversations

### 4. Analyse de Performance (`/pages/AnalysePage.tsx`)
- Métriques détaillées
- Graphiques de tendance
- Filtres de données

### 5. Gestion des Employés (`/pages/EmployesPage.tsx`)
- Liste des employés
- Ajout/Modification/Suppression
- Gestion des rôles

### 6. Gestion du Contenu (`/components/MediaPlaning.tsx`)
- Planification de contenu
- Galerie d'images
- Modération de contenu

## 🔄 État Global et Contexte

### DataContext
```typescript
// Accès aux données globales
const { users, fans, content, images } = useData();
```

### AuthContext
```typescript
// Gestion de l'authentification
const { user, login, logout } = useAuth();
```

## 🛠 API et Intégration Backend

### Configuration
```typescript
// src/api/client.ts
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
```

### Points d'API Principaux
- `/auth` - Authentification
- `/users` - Gestion des utilisateurs
- `/fans` - Gestion des fans
- `/contenu` - Gestion du contenu
- `/messages` - Messagerie
- `/images` - Gestion des médias

## 📦 Structure du Projet

```
frontend/
├── src/
│   ├── api/          # Clients API et intégrations
│   ├── components/   # Composants réutilisables
│   ├── context/      # Contextes React (Auth, Data)
│   ├── pages/        # Pages principales
│   └── types/        # Types TypeScript
```

## 🚀 Déploiement

### Variables d'Environnement
```bash
VITE_API_URL=http://localhost:3000  # URL de l'API backend
```

### Configuration Vercel
Le projet est configuré pour un déploiement sur Vercel avec :
- Build command: `npm run build`
- Output directory: `dist`
- Installation des dépendances : `npm install`

## 🧪 Tests et Qualité

### Commandes Principales
```bash
# Développement
npm run dev

# Build de production
npm run build

# Linting
npm run lint
```

## 📚 Dépendances Principales

- **React** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **DaisyUI** - Composants UI
- **React Router** - Navigation
- **Recharts** - Graphiques
- **date-fns** - Manipulation des dates

## 🔐 Bonnes Pratiques

1. **Sécurité**
   - Utilisation de `credentials: 'include'` pour les requêtes API
   - Tokens JWT stockés de manière sécurisée
   - Protection CORS configurée

2. **Performance**
   - Lazy loading des routes
   - Optimisation des images
   - Mise en cache des requêtes API

3. **UX**
   - Feedback utilisateur immédiat
   - États de chargement
   - Gestion des erreurs
   - Design responsive

4. **Code**
   - Types TypeScript stricts
   - Composants réutilisables
   - Hooks personnalisés
   - Documentation des props

## 🎨 Lien Maquette
https://xd.adobe.com/view/8845d4a5-c2d3-419e-9cd4-50295eecf94e-dd16/