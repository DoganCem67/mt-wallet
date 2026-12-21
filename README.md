# Cüzdanım

**Cüzdanım** ("My Wallet") is an income and expense tracker for university students and young workers.
Track your scholarship, allowance and salary against rent, bills, food and transport, see where your
money goes each month, and get a warning before you overspend in a category.

It is a mobile-first web app: it works on a phone and on a computer, in Turkish and English, with a light and a dark theme.

![Screenshots of Cüzdanım: overview, budget, new transaction form and fixed items in dark mode](docs/screenshot.png)

## Features

- **Accounts**: sign up, sign in and sign out with email and password. Only signed-in users can see the app pages.
- **Transactions**: add, edit and delete income and expenses (amount, category, date, optional note), with form validation.
- **Ready-made categories**: every new account gets 4 income and 10 expense categories (Scholarship, Rent, Groceries, Food, Transport…).
- **Monthly overview**: month selector, balance of the month, total income and expense, a donut chart of expenses by category and the latest transactions.
- **Fixed income and expenses**: define monthly items once (rent, scholarship, subscriptions); they are added to your transactions automatically on their day.
- **Budget**: a monthly limit per expense category. A yellow warning at 80% of the limit, a red one when it is exceeded, shown with progress bars and in a "Budget alerts" box on the overview.
- **Profile and settings**: Turkish / English and light / dark theme; both choices are remembered in the browser.
- **Sample data**: an empty account can load 3 months of realistic sample data with one click, which is useful for demos.
- **Privacy**: every user can only read and write their own data. This is enforced by Firestore security rules ([`firestore.rules`](firestore.rules)).

## Tech stack

| Part | Technology |
| --- | --- |
| User interface | [React](https://react.dev/) 19 + [Vite](https://vite.dev/) 8, JavaScript |
| Pages | [React Router](https://reactrouter.com/) 8 |
| Sign-in | Firebase Authentication (email + password) |
| Database | Cloud Firestore |
| Charts | [Recharts](https://recharts.org/) 3 |
| Styles | Plain CSS with CSS variables (light / dark theme) |
| Languages | Our own small dictionaries (`src/i18n/tr.js`, `src/i18n/en.js`) and a React context |

## Getting started

These steps set the project up from scratch on a new computer.

### 1. Prerequisites

- **Node.js 22.22 or newer** (Node.js 24 LTS is recommended). Check with `node -v`. Download it from [nodejs.org](https://nodejs.org/).
- **Git**
- A **Google account** for Firebase (the free Spark plan is enough)

### 2. Get the code

```bash
git clone https://github.com/DoganCem67/mt-wallet.git
cd mt-wallet
npm install
```

### 3. Create a Firebase project

1. Open the [Firebase Console](https://console.firebase.google.com/) and click **Create a project**. Google Analytics is not needed.
2. **Authentication**: go to **Build → Authentication → Get started**. On the **Sign-in method** tab, enable **Email/Password** (the first switch only) and save.
3. **Firestore**: go to **Build → Firestore Database → Create database**. Choose a location close to you (for example `eur3 (europe-west)`) and **Start in production mode**.
4. **Security rules**: in Firestore, open the **Rules** tab. Replace everything there with the contents of [`firestore.rules`](firestore.rules) from this repository and click **Publish**.
5. **Web app**: go to **Project settings** (gear icon) → **Your apps** and click the **`</>`** (Web) icon. Give it a name; Firebase Hosting is not needed. Firebase now shows a `firebaseConfig` object, which you need in the next step.

### 4. Add your Firebase settings to `.env`

Copy the example file:

```bash
cp .env.example .env
```

Open `.env` and fill in the values from `firebaseConfig`:

| `.env` variable | `firebaseConfig` field |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

`.env` is listed in `.gitignore`, so your settings are never committed.

### 5. Run the app

```bash
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173), create an account and click **Add sample data** to try the app with sample transactions.

**To open it on your phone**, run `npm run dev -- --host` instead and open the `Network:` address it prints (for example `http://192.168.1.20:5173`) on a phone connected to the same Wi‑Fi.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with [oxlint](https://oxc.rs/docs/guide/usage/linter.html) |

## Project structure

```
src/
  firebase.js        Connects to Firebase (reads the settings from .env)
  main.jsx           Starts React and wraps the app in the theme, language and auth providers
  App.jsx            All pages and their URLs
  pages/             One file per page: Login, Register, Overview, Transactions, TransactionForm,
                     Recurring, RecurringForm, Budget, Profile
  components/        Small reusable parts (Layout, TransactionList, ExpenseChart, BudgetBar, ...)
  context/           Shared state: AuthContext (signed-in user), DataContext (the user's data),
                     LanguageContext, ThemeContext
  services/          All Firestore and Authentication calls. Pages never call Firebase directly
  utils/             Pure functions: totals, budget levels, fixed items, validation, formatting
  i18n/              Interface texts: tr.js and en.js
  index.css          All styles; colors are CSS variables, so the dark theme only overrides them
firestore.rules      Database security rules
docs/                Screenshot used in this README
presentations/       Presentation slides
```

## Data model

All data of a user lives under their own document, so one security rule protects everything:

```
users/{userId}/
  transactions/{transactionId}   type ("income" | "expense"), amount, categoryId,
                                 date ("YYYY-MM-DD"), note, createdAt, recurringId (if added by a fixed item)
  categories/{categoryId}        name, type, color, isDefault, monthlyLimit (only if a budget is set)
  recurring/{recurringId}        type, amount, categoryId, dayOfMonth (1-28), note,
                                 lastAddedMonth ("YYYY-MM")
```

## Team

| Name | Student ID | Role |
| --- | --- | --- |
| **Yusuf Taha Doğan** | 240254100 | **Lead developer**: Firebase setup, authentication, Firestore data model and security rules, transaction, category and fixed item services, budget logic, and most of the app's features |
| Talha Dağcı | 210254066 | Frontend and design: page layouts, mobile layout, charts, light / dark theme, Turkish / English interface |
| Doğan Cem Korkmaz | 210254047 | Project setup and GitHub, testing, sample data, documentation (README, report) |

This project was developed for the **Modern Software Approaches** course.
