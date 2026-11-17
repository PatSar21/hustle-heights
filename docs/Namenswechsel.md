# Namenswechsel: „Backstreet Boss: Hustle Heights“ → „Hustle Heights: Street Boss“

Stand 2026-11-17, Branch `name-street-boss`. Grund: Die Design-Übergabe (Rechtscheck.md) nennt BACKSTREET/BOSS als Markenrisiko. Vor dem Mergen sollte eine Markenrecherche zu „Hustle Heights“ und „Street Boss“ gemacht werden (DPMA, EUIPO, USPTO, beide App-Stores), am besten durch die Kanzlei.

## Schon umgestellt

| Stelle | Vorher | Jetzt |
|---|---|---|
| Startbild (`Game.tpl.ts`, Splash) | Schriftzug im Bild `art/title.jpg` | Logo „HUSTLE HEIGHTS / STREET BOSS“ aus Design-Paket (2) auf dunklem Band über dem alten Schriftzug |
| Erste Stadt + Album-Set (`Game.js`, `formulas.ts`) | BACKSTREET, BACKSTREET LOOT | HARBORSIDE, HARBORSIDE LOOT (Design-Paket 2); Spielstände werden umgeschrieben (`save.ts`) |
| Story-Text „Real ending“ | „Backstreet Boss has a real ending …“ | „Hustle Heights has a real ending …“ |
| Konto-Zeile in Settings | „… · Backstreet Boss v0.4“ | „… · Hustle Heights v0.4“ |
| Bildschirm-Label (intern) | Backstreet Boss | Hustle Heights |
| README | Arbeitstitel | neuer Name |

## War schon „Hustle Heights“

- App-Name auf dem Handy (iOS `CFBundleDisplayName`, Android `app_name`), `capacitor.config.ts`, Seitentitel `index.html`
- App-ID `com.hustleheights.game`, Supabase-Projekt `hustle-heights`, Repo `hustle-heights`

## Noch offen

1. **Neues Titelbild** ohne gemalten Schriftzug. Das Design-Paket (2) hat noch das alte `title.png`; das Logo liegt als dunkles Band darüber. Wenn das neue Bild kommt, das Band in `Game.tpl.ts` (Kommentar „Logo for the new name“) entfernen.
2. **Store-Einträge** (Name, Untertitel, Beschreibung, Screenshots) werden ohnehin neu angelegt: dort gleich den neuen Namen verwenden.
3. **Webseite und Domain**: noch nicht angelegt, gleich mit neuem Namen planen.
4. Die Design-Übergabe (ZIP) und `tools/dc2tsx.mjs` behalten den alten Namen; das sind nur Quellen, nichts davon erscheint im Spiel.
