"""Builds two store-screenshot saves for Hustle Heights in the real bb_save format.

A: Harborside, Rooftops (floor 34), 8 bosses beaten, full crew of five, heist for Boss 9 ready.
B: Skyline, The Spire (floor 116), 34 bosses beaten, heist for Boss 35 ready.
Values follow the game's rules (crew joins, district needs, boss floor, heist requirements).
"""
import json, sys, time, datetime

T = "trash box news register fish crate barrel tools chips slot atm cart safe art gold diamond bag perfume sneakers handbag watch jewelbox rings necklace coinbag deposit bonds drawer vase statue painting crown briefcase laptop certs card server pallet wallet goldpallet luggage champagne engine furcoat chandelier piano platinum pinkdiamond".split()
now_ms = int(time.time() * 1000)
today = datetime.date.today().strftime("%a %b %d %Y")

GADS = [
    {"id": "fire", "n": "FIRECRACKER", "ch": 3, "rt": 0, "rec": 8, "col": "#ff8a2b"},
    {"id": "grab", "n": "CASH GRAB", "ch": 2, "rt": 0, "rec": 14, "col": "#5be37a"},
    {"id": "pick", "n": "LOCKPICK", "ch": 1, "rt": 0, "rec": 20, "col": "#ffc23d"},
]

def goods(upto, top=48, base_n=4200):
    # more of the early loot, less of the late loot, everything seen up to index `upto`
    out = {}
    for i in range(min(upto + 1, top)):
        out[T[i]] = max(6, int(base_n * (0.78 ** i)))
    return out

def base(**kw):
    g = {
        "run": 3, "nextRun": 1, "favBought": 38, "nShard": 410, "nLucky": 620,
        "chalDone": {}, "tree": {}, "keys": 0, "intelBank": 0, "intelDay": today, "intelToday": 96,
        "intelAcc": 12.0, "delivered": 0, "craftedSince": True, "tip": "safe", "tipT": 1320, "buff": 0,
        "owned": {}, "freeCd": 0, "bossCd": 0, "bossCdMax": 3600, "cred": 0, "credSpent": 0,
        "lp": [0, 0, 0, 0, 0], "layLows": 0, "gads": GADS,
        "tut": 99, "tutSeen": True, "ageSet": True, "age": "adult", "crewSeen": 5,
    }
    g.update(kw)
    return g

A = base(
    floor=34, maxFloor=36, cash=1_840_000, gems=1_860, tapLv=44, powLv=28, spdLv=10, bossLv=9,
    goods=goods(14, 15, 1500), shards=6, crystals=1, crystalsMade=4, favors=11,
    cr={"dmg": 12, "spd": 8, "tools": 10, "boots": 6, "cash": 5, "grip": 4, "fire": 3, "nose": 2, "bag": 2},
    crewLv=[16, 12, 13, 9, 5], claimed={str(i): 1 for i in range(1, 9)},
    chalDone={"h1": 1, "h2": 1, "h3": 1, "h4": 1}, tree={"m1": 2, "b1": 1, "c1": 1},
    intel=214, lvl=27, xp=4100, tip="art",
    outfit=["lock", "hood", "midas", "track", "street"],
    ownO={"street": 1, "track": 1, "lock": 1, "midas": 1, "hood": 1},
    bag={"id": {"count": 2, "left": 0}, "phone": {"count": 1, "left": 0}, "charm": {"count": 2, "left": 0},
         "street": 3, "vault": 1, "gold": 0, "small": 48, "big": 100},
)

B = base(
    floor=116, maxFloor=117, cash=126_400_000_000, gems=9_430, tapLv=212, powLv=148, spdLv=40, bossLv=35,
    goods=goods(46), shards=7, crystals=3, crystalsMade=19, favors=26,
    cr={"dmg": 31, "spd": 22, "tools": 28, "boots": 17, "cash": 15, "grip": 14, "fire": 9, "nose": 8, "bag": 9,
        "drill": 11, "lamp": 7, "clock": 9, "sledge": 6, "chem": 7, "magnet": 4, "map": 4, "book": 5, "kit": 3},
    crewLv=[38, 31, 33, 27, 24], claimed={str(i): 1 for i in range(1, 35)},
    chalDone={"h1": 1, "h2": 1, "h3": 1, "h4": 1, "h5": 1, "h6": 1},
    tree={"m1": 5, "m2": 4, "m4": 3, "b1": 5, "b2": 3, "c1": 5, "c2": 2},
    intel=1_260, intelToday=180, lvl=96, xp=0, tip="piano", cred=40, layLows=2,
    outfit=["lock", "hood", "midas", "night", "bomb"],
    ownO={"street": 1, "track": 1, "lock": 1, "midas": 1, "hood": 1, "night": 1, "bomb": 1},
    bag={"id": {"count": 4, "left": 0}, "phone": {"count": 2, "left": 0}, "charm": {"count": 3, "left": 0},
         "street": 5, "vault": 3, "gold": 1, "small": 80, "big": 100},
)

which = sys.argv[1]
g = {"A": A, "B": B}[which]
print(json.dumps({"v": 1, "at": now_ms, "g": g}, separators=(",", ":")))
