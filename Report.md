# Cüzdanım – Project Report

**Course:** Modern Software Approaches
**Team:** Yusuf Taha Doğan (240254100), Talha Dağcı (210254066), Doğan Cem Korkmaz (210254047)

## 1. Introduction

Students and young workers often do not know where their money goes during the month. Scholarship, pocket money and part-time salary come in; rent, food, transport and subscriptions go out. By the end of the month the money is gone and it is hard to say why.

**Cüzdanım** ("My Wallet") is a simple, mobile-first web app for tracking income and expenses. Users write down what they earn and spend, see a monthly summary, set a limit for each category and get a warning before they go over it. The app works in Turkish and English and runs in any browser, on a phone or a computer.

## 2. Related work

- **Spreadsheets and notes:** free and flexible, but entering data on a phone is slow, and there are no charts or warnings unless you build them yourself.
- **Banking apps:** show card spending automatically, but they do not include cash, and categories and limits are usually limited.
- **Budgeting apps** (for example YNAB, Spendee or Wallet by BudgetBakers): powerful, but many important features are behind a paid plan, and they have many screens and options that a student does not need.

Cüzdanım takes the useful core of these tools (quick entry, categories, a monthly summary and budget warnings) and keeps it small, free and easy to use. It also has ready-made categories that fit student life, such as Scholarship, Allowance, Rent and Installment.

## 3. Requirements and scope

**Users:** students and young workers who want a quick view of their monthly money.

**Must-have features**

1. **Accounts:** sign up, sign in and sign out with email and password. App pages are only visible after sign-in.
2. **Transactions:** add, edit and delete income and expenses (type, amount, category, date, optional note). The form checks that the amount is greater than 0, the date is valid and a category is chosen.
3. **Categories:** ready-made categories are created for every new account. Users can add their own categories, choose a color and delete them.
4. **Filter and search:** filter by date range, category and type, and search in notes.
5. **Dashboard:** month selector; total income, total expense and balance; a donut chart of expenses by category; a bar chart of income and expense for the last 6 months.
6. **Budget:** a monthly limit for each expense category. Yellow warning at 80% of the limit, red warning when the limit is exceeded. Shown on the dashboard and on the Budget page.
7. **Settings:** light/dark theme and Turkish/English language, remembered in the browser.

**Extra feature already built:** fixed (recurring) income and expenses, such as rent or a scholarship, which are added automatically on their day every month.

**Out of scope:** bank connections, multiple currencies, shared wallets and a native mobile app.

**Current status (24 December):** features 1, 2, 6 and 7, the donut chart, the default categories and fixed items work. Custom categories, filter/search and the 6-month bar chart are planned for 6 January.

> **Plan change:** our project proposal used **Next.js + Prisma + Auth.js**. We switched to **React (Vite) + Firebase**, so that every team member can understand and explain the code. Firebase gives us sign-in and a database without running our own server.

## 4. Design

### Architecture

The app is a single-page React application. It talks directly to Firebase from the browser; there is no server of our own.

```mermaid
flowchart LR
  subgraph Browser["In the browser"]
    Pages["Pages & components<br/>Overview, Transactions, Fixed, Budget, Profile"]
    Contexts["Contexts<br/>signed-in user, data, language, theme"]
    Utils["Pure functions<br/>totals, budget levels, dates, form checks"]
    Services["Services<br/>the only code that talks to Firebase"]
  end
  subgraph Firebase["Google Firebase (cloud)"]
    Auth["Firebase Authentication<br/>email and password"]
    DB["Cloud Firestore<br/>database + security rules"]
  end
  Pages --> Contexts
  Pages --> Utils
  Contexts --> Services
  Pages --> Services
  Services --> Auth
  Services --> DB
```

- **Pages and components** show the data. They never import Firebase directly.
- **Contexts** share state across pages: the signed-in user, the user's data (live updates from Firestore), the language and the theme.
- **Pure functions** (`src/utils`) do all calculations. They have no Firebase code, so they are easy to test.
- **Services** (`src/services`) are the only place that reads and writes Firebase.

**Technologies:** React, Vite, React Router, Firebase Authentication, Cloud Firestore, Recharts and plain CSS with CSS variables. Texts are stored in `tr.js` and `en.js`.

### Data model (Cloud Firestore)

All data of a user is stored under their own user id:

```
users/{userId}/
  categories/{categoryId}
    name: string
    type: "income" | "expense"
    color: string            // e.g. "#e5484d"
    isDefault?: boolean      // true for ready-made categories
    monthlyLimit?: number    // only expense categories with a budget

  transactions/{transactionId}
    type: "income" | "expense"
    amount: number           // always positive
    categoryId: string
    date: string             // "YYYY-MM-DD"
    note: string
    recurringId?: string     // set when added by a fixed item
    createdAt: timestamp

  recurring/{itemId}
    type: "income" | "expense"
    amount: number
    categoryId: string
    dayOfMonth: number       // 1–28
    note: string
    lastAddedMonth: string   // "YYYY-MM"
```

- The budget limit is a field on the category, so there is no separate budgets collection.
- A transaction added by a fixed item gets the id `recurring-{itemId}-{YYYY-MM}`. If the app is open in two tabs, the second write changes nothing, so a fixed item is never added twice.

### Security

`firestore.rules` allows a user to read and write only the documents under `users/{their own id}`. Everything else is denied. Firebase settings are kept in a `.env` file that is not committed; `.env.example` shows the variable names.

## 5. Team contributions

| Member | Role | Work so far |
|---|---|---|
| Yusuf Taha Doğan | Lead developer, backend and database | Firebase project, configuration and sign-in; Firestore data model and security rules; services for transactions, categories and fixed items; budget logic and automatic monthly fixed items; most features end to end |
| Talha Dağcı | Frontend and design | Page layouts and navigation; mobile-first design; donut chart; light and dark theme; Turkish and English interface |
| Doğan Cem Korkmaz | Setup, testing and documents | Vite + React project and GitHub repository; README with a full setup guide; sample data and screenshots; testing plan; this report; presentations |

Each member commits their own work from their own GitHub account.

## 6. Testing

**So far:**

- **Build and lint:** `npm run build` and `npm run lint` run after every change.
- **Browser tests on a phone-sized screen (390 × 844):** sign-up, form checks, add/edit/delete a transaction, sample data, fixed items (added on their day, never twice after reload), budget limits and warnings, English mode, dark theme and settings kept after reload.
- **Security rules:** we checked that a signed-out user cannot read data and that a user cannot read another user's data.
- **Calculation checks:** budget levels (79% → ok, 80% → warning, 100% → warning, 101% → over) and due months for fixed items, including the change of year.

**Next (6 January):** unit tests with Vitest for the pure functions in `src/utils` (totals, budget levels, dates and form checks), run with `npm test`.

## 7. AI usage

We used **Claude Code**, an AI coding assistant, as a support tool:

- **Project structure:** it helped us split the code into pages, services and helper functions.
- **Coding:** we described each feature in plain Turkish and got code suggestions. Example prompt: *"Bir sayfa daha ekleyelim … sabit gelir ve gider ekleme kısımları olsun."* ("Let's add a page for fixed income and expenses.") This became the Fixed page.
- **Database rules:** it helped us write and check the Firestore security rules.
- **Testing:** it suggested test cases and ran browser tests on a phone-sized screen.
- **UI design:** it gave ideas for the mobile layout, colors and dark mode; we chose what to keep.

**How we stayed in control:** we wrote a brief with fixed rules (simple, readable code; no new packages without asking; secrets only in `.env`; the AI never commits). We approved every plan before code was written, every change was checked with build, lint and tests, and we read the code so each of us can explain any file.

## 8. Conclusion

We have a working first version of Cüzdanım: sign-in, transactions, ready-made categories, a monthly dashboard with a donut chart, budget warnings, fixed items, Turkish and English, and a dark theme. Switching from Next.js + Prisma to React + Firebase made the project simpler for the whole team.

**Next steps:** custom categories, filter and search, the 6-month bar chart and Vitest unit tests by 6 January; the final version by 12 January. Later we would like to add **Walki**, a spending assistant that shows short warnings and tips (for example "You spent 30% more on food than last month") calculated from the user's own data.
