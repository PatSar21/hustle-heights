#!/bin/zsh
# usage: load_save.sh A|B  — reinstall the app clean and put the given save into native storage
set -e
SP=${0:A:h}
xcrun simctl terminate booted com.hustleheights.game 2>/dev/null || true
xcrun simctl uninstall booted com.hustleheights.game
xcrun simctl install booted /tmp/hh-dd/Build/Products/Debug-iphonesimulator/App.app
D=$(xcrun simctl get_app_container booted com.hustleheights.game data)
python3 -I $SP/make_saves.py $1 > $SP/save$1.json
xcrun simctl spawn booted defaults write "$D/Library/Preferences/com.hustleheights.game" CapacitorStorage.bb_save -string "$(cat $SP/save$1.json)"
echo "loaded save $1"
