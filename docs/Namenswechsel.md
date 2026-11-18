# Namenswechsel: „Backstreet Boss: Hustle Heights“ → „Hustle Heights: Street Boss“

Stand 2026-11-17, Branch `name-street-boss`. Grund: Die Design-Übergabe (Rechtscheck.md) nennt BACKSTREET/BOSS als Markenrisiko. Vor dem Mergen sollte eine Markenrecherche zu „Hustle Heights“ und „Street Boss“ gemacht werden (DPMA, EUIPO, USPTO, beide App-Stores), am besten durch die Kanzlei.

## Schon umgestellt

| Stelle | Vorher | Jetzt |
|---|---|---|
| Startbild (`art/title.jpg`, Splash) | Schriftzug „BACKSTREET BOSS“ im Bild | neues Titelbild aus Design-Paket (3) mit Logo „HUSTLE HEIGHTS / STREET BOSS“ (Layout wie im Prototyp) |
| Erste Stadt + Album-Set (`Game.js`, `formulas.ts`) | BACKSTREET, BACKSTREET LOOT | HARBORSIDE, HARBORSIDE LOOT (Design-Paket 2); Spielstände werden umgeschrieben (`save.ts`) |
| Story-Text „Real ending“ | „Backstreet Boss has a real ending …“ | „Hustle Heights has a real ending …“ |
| Konto-Zeile in Settings | „… · Backstreet Boss v0.4“ | „… · Hustle Heights v0.4“ |
| Bildschirm-Label (intern) | Backstreet Boss | Hustle Heights |
| README | Arbeitstitel | neuer Name |

## War schon „Hustle Heights“

- App-Name auf dem Handy (iOS `CFBundleDisplayName`, Android `app_name`), `capacitor.config.ts`, Seitentitel `index.html`
- App-ID: jetzt `de.sarpendigital.hustleheights` (`com.hustleheights.game` war bei Apple vergeben), Supabase-Projekt `hustle-heights`, Repo `hustle-heights`

## Noch offen

1. **Markenrecherche** zu „Hustle Heights“ und „Street Boss“ (laut Rechtscheck auch gegen BOSS/HUGO BOSS). Im Design-Paket (3) gibt es `art/title-clean.png` ohne Schrift, falls sich der Name noch ändert.
2. **Store-Einträge** (Name, Untertitel, Beschreibung, Screenshots) werden ohnehin neu angelegt: dort gleich den neuen Namen verwenden.
3. **Webseite und Domain**: noch nicht angelegt, gleich mit neuem Namen planen.
4. Die Design-Übergabe (ZIP) und `tools/dc2tsx.mjs` behalten den alten Namen; das sind nur Quellen, nichts davon erscheint im Spiel.
