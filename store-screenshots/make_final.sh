#!/bin/zsh
# Renders the captioned store images from the raw screenshots. Run from store-screenshots/.
set -e
cd ${0:A:h}
swiftc -O frame.swift -o /tmp/hh-frame
F=PressStart2P.ttf
mkdir -p ios-6.9-final
/tmp/hh-frame $F ios-6.9/01-hustle.png ios-6.9-final/01-hustle.png "YOUR CREW HUSTLES|WHILE YOU'RE AWAY"
/tmp/hh-frame $F ios-6.9/02-heist.png  ios-6.9-final/02-heist.png  "CRACK THE VAULT|IN 40 SECONDS"
/tmp/hh-frame $F ios-6.9/03-crew.png   ios-6.9-final/03-crew.png   "BUILD A CREW|OF FIVE"
/tmp/hh-frame $F ios-6.9/04-bench.png  ios-6.9-final/04-bench.png  "CRAFT 18 RECIPES|AT LOU'S WORKBENCH"
/tmp/hh-frame $F ios-6.9/05-stash.png  ios-6.9-final/05-stash.png  "LOOT, BOXES|AND GEAR"
/tmp/hh-frame $F ios-6.9/06-spire.png  ios-6.9-final/06-spire.png  "120 FLOORS.|36 BOSSES.|ONE KINGPIN."

# iPad 13" set (2064 x 2752)
mkdir -p ipad-13-final
I="0.80 80"
/tmp/hh-frame $F ipad-13/01-hustle.png ipad-13-final/01-hustle.png "YOUR CREW HUSTLES|WHILE YOU'RE AWAY" ${=I}
/tmp/hh-frame $F ipad-13/02-heist.png  ipad-13-final/02-heist.png  "CRACK THE VAULT|IN 40 SECONDS" ${=I}
/tmp/hh-frame $F ipad-13/03-crew.png   ipad-13-final/03-crew.png   "BUILD A CREW|OF FIVE" ${=I}
/tmp/hh-frame $F ipad-13/04-bench.png  ipad-13-final/04-bench.png  "CRAFT 18 RECIPES|AT LOU'S WORKBENCH" ${=I}
/tmp/hh-frame $F ipad-13/05-stash.png  ipad-13-final/05-stash.png  "LOOT, BOXES|AND GEAR" ${=I}
/tmp/hh-frame $F ipad-13/06-spire.png  ipad-13-final/06-spire.png  "120 FLOORS.|36 BOSSES.|ONE KINGPIN." ${=I}

# iPhone medium display (1206 x 2622), the size App Store Connect asks for
mkdir -p ios-6.3-final
for f in ios-6.9-final/*.png; do sips -z 2622 1206 "$f" --out ios-6.3-final/${f:t} >/dev/null; done
