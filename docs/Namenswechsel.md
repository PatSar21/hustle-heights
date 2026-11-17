# Namenswechsel: „Backstreet Boss: Hustle Heights“ → „Hustle Heights: Street Boss“

Stand 2026-11-17, Branch `name-street-boss`. Grund: Die Design-Übergabe (Rechtscheck.md) nennt BACKSTREET/BOSS als Markenrisiko. Vor dem Mergen sollte eine Markenrecherche zu „Hustle Heights“ und „Street Boss“ gemacht werden (DPMA, EUIPO, USPTO, beide App-Stores), am besten durch die Kanzlei.

## Schon umgestellt

| Stelle | Vorher | Jetzt |
|---|---|---|
| Startbild (`Game.tpl.ts`, Splash) | Schriftzug im Bild `art/title.jpg` | Platzhalter-Logo „HUSTLE HEIGHTS / STREET BOSS“ über dem alten Schriftzug |
| Story-Text „Real ending“ | „Backstreet Boss has a real ending …“ | „Hustle Heights has a real ending …“ |
| Konto-Zeile in Settings | „… · Backstreet Boss v0.4“ | „… · Hustle Heights v0.4“ |
| Bildschirm-Label (intern) | Backstreet Boss | Hustle Heights |
| README | Arbeitstitel | neuer Name |

## War schon „Hustle Heights“

- App-Name auf dem Handy (iOS `CFBundleDisplayName`, Android `app_name`), `capacitor.config.ts`, Seitentitel `index.html`
- App-ID `com.hustleheights.game`, Supabase-Projekt `hustle-heights`, Repo `hustle-heights`

## Noch offen

1. **Neues Titelbild** ohne gemalten Schriftzug (oder mit dem neuen Namen). Das Platzhalter-Logo ist nur eine Übergangslösung. Danach den Platzhalter in `Game.tpl.ts` (Kommentar „PLACEHOLDER logo“) entfernen.
2. **Erste Stadt „BACKSTREET“** und das Album-Set „BACKSTREET LOOT“ (`Game.js`, `formulas.ts`). Das ist ein Ortsname im Spiel, nicht der Spieltitel. Ob er bleiben darf, gehört mit in die Rechtsprüfung. Ein Umbenennen ist schnell gemacht (z. B. „THE ALLEY“), betrifft aber nur Texte.
3. **Store-Einträge** (Name, Untertitel, Beschreibung, Screenshots) werden ohnehin neu angelegt: dort gleich den neuen Namen verwenden.
4. **Webseite und Domain**: noch nicht angelegt, gleich mit neuem Namen planen.
5. Die Design-Übergabe (ZIP) und `tools/dc2tsx.mjs` behalten den alten Namen; das sind nur Quellen, nichts davon erscheint im Spiel.
