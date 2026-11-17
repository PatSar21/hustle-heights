# Prüfliste: Was der Prototyp wirklich tut

Stand 17.11.2026, Durchsicht des Codes aus `Game.dc.html` (v0.4) nach der Übernahme.
Geprüft durch Lesen des Codes und automatische Spieltests, nicht durch langes Spielen.
Einzelne Punkte können daher noch ungenau sein.

## Funktioniert im Spiel
- Tippen und Halten, Crew, Durchläufe, Stockwerke, Viertel-Sperren nach Bossen
- Heist-Plan (Stockwerk, Intel, Wechsel-Aufgabe) und Heist-Kampf mit 3 Phasen
- Lous Workbench: Beute verkaufen, 18 Rezepte craften, Rep Crystals
- Crew-Training mit Favors, Outfits anziehen
- Hustle Tree, 6 Challenges mit eigenem Spielstand
- Offline-Ertrag, Golden Floor, Hot Tip, Glücksfunde, Rep Shards, Gadgets
- Collection mit Bonus je Reihe, Tutorial, Altersfrage, Einstellungen, Musik und Sound
- Finish Line mit Kingpin's Ledger

## In dieser Umsetzung neu gebaut
- Neues Spiel und Speichern (Prototyp startete immer im Demo-Stand)
- Daten löschen
- Lay Low: Auslösen, Street-Cred-Bonus auf Cash und Schaden, 5 Cred-Perks (Bosse bleiben, Entscheidung Patrick)
- Käufe über App Store und Google Play, „Restore purchases“
- 3× Gadget Damage wirkte nur beim Firecracker, jetzt auch beim Lockpick
- Fehler behoben: „RING“ gab die 3.600 Diamanten auch vor Boss 36 und beliebig oft

## Nur Schaufenster (keine Wirkung im Spiel)
Diese Punkte sind im Prototyp sichtbar, liefern aber nichts oder etwas anderes als beschrieben.

**Stash**
- Der Stash-Screen hat ein eigenes, festes Beispiel-Inventar (Fake ID, Burner Phone, Lucky Charm, Boxen, Heat Meter). Er ist nicht mit dem Spielstand verbunden.
- Mit Diamanten gekaufte Dinge (Fake ID ×3, Burner Phone ×3, Lucky Charm ×2, Street Box ×5, Vault Box) ziehen Diamanten ab und melden „is in your Stash“, kommen dort aber nicht an.
- Street, Vault und Gold Box mit festem Inhalt gibt es nur als Text.

**Echtgeld-Angebote, die nicht vollständig liefern**
| Angebot | Versprochen | Im Prototyp |
|---|---|---|
| Double Hustle €4.99 | All cash ×2 | keine Wirkung |
| VIP Card €2.99 | Heat Meter 25 % schneller, +100 Diamanten | nur die 100 Diamanten (Heat Meter gibt es nicht) |
| 5th Crew Slot €1.99 | Fünftes Crew-Mitglied | nur Anzeige „5 / 5“, es kommt kein fünftes Mitglied |
| Heist Kit €1.99 | Fake ID ×5, Burner Phone ×5, Lucky Charm ×3 | nichts |
| Box Haul €2.99 | Street Box ×10, Vault Box ×2 | nichts |
| Boss Starter Pack €2.99 | 1.200 Diamanten, 5 Vault Boxes, Lucky Sticker | nur die Diamanten |
| Lou's Welcome Deal €1.99 | 225 Diamanten, 20 Street Boxes, 10 Vault Boxes | nur die Diamanten |
| Founders Bundle €19.99 | 3.500 Diamanten, Boxen, Supply Drops, Founder's Firecracker, Lounge, Boni | Diamanten, 24 Std. offline, schnellere Gratis-Box. Der Rest fehlt |

Die übrigen Angebote (Diamanten, 2× Cash, 2× Cred, 2× Loot, 3× Gadget Damage, Auto Gadgets, Night Shift, Packs, Value Bundles) liefern das Beschriebene.

**Sonstiges**
- Bestenliste: feste Beispieldaten, Beitritt ohne Server
- Hall of Kings: nur ein Häkchen, keine Liste
- Ring-Code `HBR-…`: fest, nicht je Spieler
- Geschenk-Fenster (Gift): fester Betrag ($184.200 + 40 Diamanten), nur in der Vorschau erreichbar
- Lou's Tipp 4 erklärt den Firecracker vor Boss 1, laut Unlock-Liste kommt er erst mit Boss 1

## Folge für den Store
Echtgeld-Angebote, die nicht liefern, was sie versprechen, dürfen so nicht in den Store
(Verbraucherrecht, Store-Richtlinien). Bis das Stash- und Box-System gebaut ist, sollten die
betroffenen Angebote entweder gebaut oder aus dem Shop genommen werden.
