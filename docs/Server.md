# Server (Supabase)

Stand 17.11.2026. Der Code liegt im Repo, ein Supabase-Projekt ist noch nicht angelegt.
Ohne Server läuft das Spiel wie bisher nur auf dem Gerät (Bestenliste, Ring-Code und
Kaufprüfung sind dann aus).

## Was der Server macht
| Aufgabe | Wo |
|---|---|
| Konto je Installation (anonym, ohne E-Mail) | Supabase Auth, „Anonymous sign-ins“ |
| Cloud-Spielstand, neuester Stand gewinnt | `push_save`, `pull_save`, `src/platform/server.ts` |
| Serverzeit für Offline-Ertrag, Boss-Pausen, Intel-Tag, Supply Drops | `hello`, `src/platform/clock.ts` |
| Bestenliste nur nach Beitritt (Spitzname, bestes Stockwerk, Prestige %, Abschluss %, Stern bei Käufen) | `set_board`, `board_top` |
| Plausibilität: Bosse nicht schneller als das Intel-Tageslimit erlaubt (Boss 36 frühestens Tag 122) | `push_save`, `min_days` |
| Ring-Code `HBR-XXXX-XXXX` je Spieler, nur nach Boss 36 | `claim_ring` |
| Hall of Kings, freiwillig, nur Spitzname | `set_hall`, `hall_of_kings` |
| Kaufbelege bei Apple / Google prüfen | Edge Function `verify-purchase` |
| Daten löschen: Konto, Spielstand, Bestenliste, Hall, Kaufeinträge, sofort | `delete_me` |

Spieler können die Tabellen nicht direkt lesen oder schreiben (Row Level Security ohne Regeln),
nur über diese Funktionen.

## Einrichten (einmalig)
1. Projekt auf supabase.com anlegen, Region **Frankfurt (eu-central-1)**. AV-Vertrag (DPA) im Dashboard abschließen.
2. Authentication › Sign In / Providers: **Allow anonymous sign-ins** einschalten.
3. Datenbank: `supabase/migrations/20261117000000_init.sql` ausführen (SQL-Editor oder `npx supabase db push`).
4. Edge Function: `npx supabase functions deploy verify-purchase`.
5. Secrets für die Kaufprüfung (`npx supabase secrets set NAME=wert`):
   - Apple: `APPLE_ISSUER_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` (Inhalt der .p8-Datei), `APPLE_BUNDLE_ID` (aus App Store Connect › Users and Access › Integrations › In-App Purchase)
   - Google: `GOOGLE_SERVICE_ACCOUNT` (JSON-Schlüssel eines Dienstkontos mit Zugriff in der Play Console), `GOOGLE_PACKAGE`
6. App: Datei `.env.production` mit `VITE_SUPABASE_URL=...` und `VITE_SUPABASE_ANON_KEY=...` (Project Settings › API), dann neu bauen.

Die Namen der Menüpunkte bei Supabase, Apple und Google können sich geändert haben. Bitte beim
Einrichten mit der aktuellen Doku abgleichen.

## Prüfen
- `PGHOST=... PGPORT=... PGUSER=postgres supabase/tests/run.sh` testet die Datenbank-Funktionen auf
  einer leeren lokalen Postgres-16-Datenbank (31 Prüfungen).
- `tests/sync.test.ts` prüft die Regel „neuester Stand gewinnt“.
- Die Kaufprüfung bei Apple und Google ist noch nicht gegen die echten Schnittstellen getestet. Das
  geht erst mit den Store-Konten und einem Testkauf (TestFlight / Play interner Test).

## Bekannte Grenzen
- Das Konto hängt an der Installation. Neues Handy oder App gelöscht = neues Konto. Abhilfe:
  Anmeldung mit Apple / Google verknüpfen (nächster Schritt, braucht die Store-Konten).
- Dauerhafte Käufe folgen beim „Restore purchases“ dem neuen Konto, verbrauchbare nicht.
- Spitznamen werden erzeugt (`Boss-1234`), ein eigener Name ist noch nicht möglich.
- „Friends“ und „Germany“ in der Bestenliste gibt es im echten Spiel nicht (bräuchte Freundesliste
  bzw. Land), nur „Global“.
- Der Satz „Top 1,000 each week get a free badge“ ist entfernt, weil es kein Wochen-Abzeichen gibt.
- Beim Start wartet die App höchstens 4 Sekunden auf den Server, danach geht es offline weiter.
