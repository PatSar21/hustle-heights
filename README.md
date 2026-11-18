# Hustle Heights: Street Boss (vorher Arbeitstitel „Backstreet Boss: Hustle Heights“)

Idle-Heist-Spiel im Pixel-Look für iOS, Android und Web. Gebaut mit TypeScript, React, Vite und Capacitor.
Grundlage ist die Design-Übergabe v0.4 (Prototyp `Game.dc.html`, Stand 17.11.2026).

## Stand

| Bereich | Stand |
|---|---|
| Alle Screens und Formeln aus dem Prototyp | übernommen, sehen aus wie die Design-Screenshots |
| Neues Spiel und Spielstand auf dem Gerät | neu (der Prototyp startete immer im Demo-Stand und speicherte nichts) |
| Daten löschen (Settings & Privacy) | neu, mit zweitem Tipp als Bestätigung |
| iOS- und Android-Projekt, App-Icon, Hochformat, Vibration | eingerichtet, noch nicht auf einem Gerät gebaut |
| Käufe (App Store / Google Play) | angebunden (cordova-plugin-purchase), Produkte müssen noch in den Stores angelegt werden, Prüfung der Belege über den Server |
| Server: Cloud-Spielstand, Serverzeit, Bestenliste, Hall of Kings, Ring-Code, Kaufprüfung, Löschen | läuft auf Supabase (Frankfurt), Kaufprüfung braucht noch die Store-Schlüssel, siehe [docs/Server.md](docs/Server.md) |
| Lay Low (Prestige) | fertig: Neustart für Street Cred, Bonus, 5 Perks, Bosse bleiben |
| Stash, Boxen, Heat Meter, alle Kauf-Inhalte | fertig (Etappe 3), Details in der Prüfliste |
| Fünftes Crew-Mitglied | „Juno, Driver“ als Platzhalter |
| Musik und Sound | live erzeugt wie im Prototyp |
| Webseite | fehlt noch |

## Starten

```bash
npm install
npm run dev        # Spiel im Browser, http://localhost:5173
npm test           # Formel- und Spielstand-Tests
npm run build      # fertige Web-Version in dist/
```

## Auf dem Handy bauen (auf dem Mac)

Voraussetzungen: Xcode (iOS) bzw. Android Studio (Android).

```bash
npm run build && npx cap sync
npx cap open ios       # öffnet Xcode, dort Gerät wählen und ▶
npx cap open android   # öffnet Android Studio, dort Gerät wählen und ▶
```

Die App-ID ist `de.sarpendigital.hustleheights` (iOS und Android gleich, `capacitor.config.ts`).
`com.hustleheights.game` war bei Apple schon vergeben. Nach dem ersten Store-Upload lässt sie sich nicht mehr ändern.

## Aufbau

- `src/game/logic/*.js` – Spiellogik aus dem Prototyp. Änderungen gegenüber dem Prototyp sind mit `PORT:` markiert.
- `src/game/tpl/*.tpl.ts` – Screens (aus dem Prototyp umgewandelt mit `tools/dc2tsx.mjs`, jetzt von Hand gepflegt).
- `src/game/formulas.ts` – Kernformeln mit Tests in `tests/`.
- `src/game/save.ts` – neues Spiel, Speichern, Laden, Löschen.
- `src/game/bag.ts` – Stash: Items, Boxen, Heat Meter, Supply Drops.
- `src/platform/server.ts`, `clock.ts` – Server-Anbindung und Serverzeit. `supabase/` – Datenbank und Kaufprüfung.
- `src/platform/native.ts` – Vibration, Statusleiste, Spielstand-Kopie im nativen Speicher.
- `src/runtime/` – kleiner Ersatz für die Laufzeit des Design-Tools.
- `public/art/` – Pixel-Grafik aus der Übergabe (`art/px/` und UI-Bilder).
- `resources/` – Quellbilder für App-Icon und Startbild (`npx @capacitor/assets generate`).

## Prüfen

- `tools/compare.mjs` rendert alle Screens im Demo-Stand und legt sie neben die Design-Screenshots.
- `tools/playtest.mjs` spielt ein neues Spiel automatisch an (Start, Altersfrage, Tippen, Upgrades, Neuladen).

## Was der Prototyp wirklich tut

Siehe [docs/Pruefliste-Prototyp.md](docs/Pruefliste-Prototyp.md): was im Prototyp nur Schaufenster war und wie es jetzt gebaut ist.

## Käufe

Produkt-IDs für App Store Connect und Google Play Console: `hh_` + Shop-ID, z. B. `hh_g1` (100 Diamanten) oder `hh_founder`. Die vollständige Liste mit Typ (verbrauchbar / dauerhaft) steht in `src/platform/store.ts`.

## Offene Punkte aus der Umsetzung

- Intel-Bedarf: Laut README 27.600 und mindestens 128 Tage. Die Formel im Prototyp ergibt 26.412 Intel, also etwa 123 Tage bei 216 pro Tag (siehe `tests/formulas.test.ts`).
- Gadgets: Die Unlock-Liste nennt Firecracker ab Boss 1, Cash Grab ab Boss 3, Lockpick ab Boss 5. Im Prototyp sind alle drei ab Start da, und Lous Tipp 4 erklärt den Firecracker schon vor Boss 1. Im Moment wie im Prototyp.
- Rechtliches laut `docs/Rechtscheck.md` der Übergabe (Name, KI-Bildrechte, Impressum, Datenschutz) ist nicht Teil des Codes.
