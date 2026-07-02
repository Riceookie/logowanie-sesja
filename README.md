# Logowanie i sesja

Zadanie **„Logowanie i sesja"**: rejestracja, logowanie, trasa chroniona i wylogowanie.

## Stos

- **Vite + React + React Router** — statyczny frontend na **GitHub Pages**.
- **Supabase Auth** — rejestracja/logowanie e-mail+hasło. Hasła hashowane (bcrypt)
  i przechowywane po stronie Supabase, sesja jako JWT (auto-odświeżanie).

## Jak działa

- `/login` — rejestracja i logowanie (`supabase.auth.signUp` / `signInWithPassword`).
- `/dashboard` — **trasa chroniona** (`ProtectedRoute`): bez sesji przekierowuje na `/login`.
- Wylogowanie: `supabase.auth.signOut()` — kończy sesję.
- Sesja przeżywa odświeżenie strony (trzymana w `localStorage`).

Komunikaty tłumaczone na polski: „złe dane logowania", „konto już istnieje" itd.

## Bezpieczeństwo

- W kodzie tylko wartości **publiczne** (URL + klucz `publishable/anon`).
- Hasła nigdy nie są w kodzie ani w repozytorium — obsługuje je Supabase.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Deploy (GitHub Pages)

`npm run build` → publikacja `dist/` na branch `gh-pages`.
