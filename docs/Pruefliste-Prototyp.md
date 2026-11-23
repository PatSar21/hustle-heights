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
- Stash am Spielstand: Items, Street/Vault/Gold Box, Heat Meter, alle Kauf-Inhalte kommen an
- Fünftes Crew-Mitglied „Juno, Driver“ (Platzhalter, Entscheidung Patrick): kommt nach Boss 6 oder sofort mit „5th Crew Slot“

## Stash und Kauf-Inhalte (Etappe 3)
Früher nur Schaufenster, jetzt im Spiel. Wo der Prototyp nichts Genaues sagt, steht hier, wie es gebaut ist.

**Items** (laufen nur, solange das Spiel offen ist, je eins gleichzeitig)
| Item | Dauer | Wirkung |
|---|---|---|
| Fake ID | 2 Min. | +25 % Schaden im Heist (Boss). Text war „+25% heist success“, jetzt „+25% heist damage“ |
| Burner Phone | 3 Min. | Crew schlägt 50 % schneller |
| Lucky Charm | 2 Min. | Glücksfund etwa alle 30 Sek. statt etwa alle 15 Min. Text war „+1 Lucky Break level“ (gibt es im Spiel nicht) |

**Boxen** (fester Inhalt laut Shop-Text): Street = 25 Diamanten + Fake ID, Vault = 100 Diamanten + Burner Phone + Rep Shard, Gold = 400 Diamanten + Rep Crystal. Ab 10 Boxen gibt es „×10“.

**Heat Meter**: ab Hustler-Level 15 (Text in der Level-Info). Füllt sich beim Öffnen: Street +12/+4, Vault +25/+10, Gold +40/+20 (klein/groß, eigene Werte). VIP Card ×1,25. Klein voll → 1 Fake ID, groß voll → 1 Vault Box. Die Gratis-Box zählt als Street Box.

**Echtgeld-Angebote**
| Angebot | Liefert jetzt |
|---|---|
| Double Hustle | Cash ×2 (zusätzlich zu „2× Cash Income“, zusammen ×4) |
| VIP Card | 100 Diamanten, Heat Meter 25 % schneller |
| 5th Crew Slot | das nächste Crew-Mitglied kommt sofort, Juno ohne Kauf nach Boss 6 |
| Heist Kit | Fake ID ×5, Burner Phone ×5, Lucky Charm ×3 |
| Box Haul | Street Box ×10, Vault Box ×2 |
| Boss Starter Pack | 1.200 Diamanten, 5 Vault Boxes, Lucky Sticker (+0,5 % Cash) |
| Lou's Welcome Deal | 225 Diamanten, 20 Street Boxes, 10 Vault Boxes |
| Founders Bundle | 3.500 Diamanten, 4 Gold Boxes, 25 Vault Boxes (Angebot nannte 250, gekürzt, siehe unten), 24 Std. offline, Gratis-Box 60 Sek. schneller, Brecheisen-, Gadget-Schaden und XP ×1,25, +2 Gadget-Ladungen, Aufladen ×1,1, +2 % doppelte Beute, Supply Drop jede Stunde (20 Diamanten, Street Box, Fake ID; höchstens 24 auf Vorrat), Founder's Firecracker |

Selbst festgelegt (von Patrick am 17.11.2026 freigegeben):
- Founder's Firecracker: Wer als Founder den Firecracker von Hand zündet, bekommt 1 Min. doppeltes Tempo (Crew und Halten), höchstens alle 10 Min.
- Die Zeile „Founder rank in the crew chat“ ist entfernt, weil es keinen Crew-Chat gibt.
- „Founder stat page and badge“ / „Founder Lounge“: Founder-Karte oben auf der Stats-Seite (Abzeichen, Founder seit, erhaltene Supply Drops, gezündete Founder's Firecracker).
- 25 statt 250 Vault Boxes: 250 wären 25.000 Diamanten, 250 Burner Phones und 250 Rep Shards gewesen. Mit 25 enthält das Bundle zusammen etwa 7.600 Diamanten Gegenwert (3.500 + 4 × 400 + 25 × 100) für €19,99, beim 100er-Paket (€0,99) entspricht das etwa €75.
- Diamanten-Items im Shop (Fake ID ×3 usw.) kommen jetzt im Stash an.

## Noch nicht gebaut
- Bestenliste: feste Beispieldaten, Beitritt ohne Server
- Hall of Kings: nur ein Häkchen, keine Liste
- Ring-Code `HBR-…`: fest, nicht je Spieler
- Geschenk-Fenster (Gift): fester Betrag ($184.200 + 40 Diamanten), nur in der Vorschau erreichbar
- Lou's Tipp 4 erklärt den Firecracker vor Boss 1, laut Unlock-Liste kommt er erst mit Boss 1

## Folge für den Store
Echtgeld-Angebote müssen liefern, was sie versprechen (Verbraucherrecht, Store-Richtlinien).
Das gilt jetzt für alle Angebote.
