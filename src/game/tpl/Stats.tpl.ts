// Screen markup for Stats, converted from Stats.dc.html (design handoff v0.4) by tools/dc2tsx.mjs.
/* eslint-disable */
import { el, txt, iff, each, comp, r, cat, css, type Vals } from '../../runtime/tpl';

export default function render(v: Vals) {
  return [
    el("div", {style: css(cat("width: 100%; max-width: 390px; min-height: ", r(v, "rootH"), "; height: ", r(v, "rootHH"), "; box-sizing: border-box; background: #0b0a12; color: #f2e9d8; font-family: 'VT323', monospace; display: flex; flex-direction: column; overflow: hidden;"))}, [
        " ",
        iff(v, "standalone", (v) => [
            el("div", {style: {"height":"34px","flex":"none","display":"flex","alignItems":"center","justifyContent":"space-between","padding":"0 24px","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8"}}, [
                " ",
                el("span", {}, [
                    "9:41"
                  ]),
                " ",
                el("span", {style: {"display":"flex","gap":"6px","alignItems":"center"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 12 8", "width": "18", "height": "12", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "0", "y": "6", "width": "2", "height": "2", "fill": "#f2e9d8"}, []),
                        el("rect", {"x": "3", "y": "4", "width": "2", "height": "4", "fill": "#f2e9d8"}, []),
                        el("rect", {"x": "6", "y": "2", "width": "2", "height": "6", "fill": "#f2e9d8"}, []),
                        el("rect", {"x": "9", "y": "0", "width": "2", "height": "8", "fill": "#f2e9d8"}, [])
                      ]),
                    " ",
                    el("svg", {"viewBox": "0 0 14 8", "width": "24", "height": "12", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "0", "y": "0", "width": "12", "height": "8", "fill": "#f2e9d8"}, []),
                        el("rect", {"x": "1", "y": "1", "width": "10", "height": "6", "fill": "#0b0a12"}, []),
                        el("rect", {"x": "2", "y": "2", "width": "7", "height": "4", "fill": "#5be37a"}, []),
                        el("rect", {"x": "12", "y": "2", "width": "2", "height": "4", "fill": "#f2e9d8"}, [])
                      ]),
                    " "
                  ]),
                " "
              ])
          ]),
        " ",
        el("div", {style: {"display":"flex","alignItems":"center","gap":"12px","padding":"14px 14px 12px","borderBottom":"2px solid #3a3047"}}, [
            " ",
            el("a", {"href": "Game.dc.html", "onClick": r(v, "back"), "aria-label": "Back", style: {"display":"flex","alignItems":"center","justifyContent":"center","width":"44px","height":"44px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000","color":"#f2e9d8"}}, [
                " ",
                el("svg", {"viewBox": "0 0 16 16", "width": "18", "height": "18", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "3", "y": "7", "width": "11", "height": "2", "fill": "currentColor"}, []),
                    el("rect", {"x": "5", "y": "5", "width": "2", "height": "2", "fill": "currentColor"}, []),
                    el("rect", {"x": "5", "y": "9", "width": "2", "height": "2", "fill": "currentColor"}, []),
                    el("rect", {"x": "7", "y": "3", "width": "2", "height": "2", "fill": "currentColor"}, []),
                    el("rect", {"x": "7", "y": "11", "width": "2", "height": "2", "fill": "currentColor"}, [])
                  ]),
                " "
              ]),
            " ",
            el("h1", {style: {"margin":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"16px","fontWeight":"400","color":"#ffb43a"}}, [
                "STATS"
              ]),
            " ",
            el("span", {style: {"marginLeft":"auto","fontSize":"20px","color":"#b3aac2"}}, [
                "Live values"
              ]),
            " "
          ]),
        " ",
        el("div", {style: {"display":"flex","flexDirection":"column","gap":"18px","padding":"16px 14px","flex":"1"}}, [
            " ",
            // PORT: Founder badge and stats (Founders Bundle), not in the handoff screens
            iff(v, "founder", (v) => [
                el("section", {"aria-label": "Founder", style: {"display":"flex","flexDirection":"column","background":"#1f1a0e","border":"2px solid #ffd36a","boxShadow":"4px 4px 0 #000"}}, [
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"10px 12px","borderBottom":"2px solid #3a2f12"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","padding":"5px 7px","color":"#0b0a12","background":"#ffd36a","boxShadow":"2px 2px 0 #000"}}, ["★ FOUNDER"]),
                        el("span", {style: {"fontSize":"20px","lineHeight":"1","color":"#e8d9b0"}}, ["Thanks for backing the game."])
                      ]),
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #3a2f12"}}, [
                        el("span", {style: {"fontSize":"22px","color":"#e8d9b0"}}, ["Founder since"]),
                        el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#ffd36a"}}, [txt("", r(v, "fSince"), "")])
                      ]),
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #3a2f12"}}, [
                        el("span", {style: {"fontSize":"22px","color":"#e8d9b0"}}, ["Supply drops received"]),
                        el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#ffd36a"}}, [txt("", r(v, "fDrops"), "")])
                      ]),
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #3a2f12"}}, [
                        el("span", {style: {"fontSize":"22px","color":"#e8d9b0"}}, ["Founder's Firecrackers lit"]),
                        el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#ffd36a"}}, [txt("", r(v, "fFast"), "")])
                      ]),
                  ])
              ]),
            el("section", {style: {"display":"flex","flexDirection":"column","background":"#17141f","border":"2px solid #3a3047","boxShadow":"4px 4px 0 #000"}}, [
                " ",
                el("h2", {style: {"margin":"0","padding":"10px 12px 8px","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","fontWeight":"400","color":"#5be37a","borderBottom":"2px solid #2a2433"}}, [
                    "INCOME"
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #2a2433"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#5be37a"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Money per second"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#5be37a"}}, [
                        txt("", r(v, "mps"), "")
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #2a2433"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#6fd3ff"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Diamonds"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#6fd3ff"}}, [
                        txt("", r(v, "gems"), "")
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#ffb43a"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Completion"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#f2e9d8"}}, [
                        txt("", r(v, "comp"), "")
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("section", {style: {"display":"flex","flexDirection":"column","background":"#17141f","border":"2px solid #3a3047","boxShadow":"4px 4px 0 #000"}}, [
                " ",
                el("h2", {style: {"margin":"0","padding":"10px 12px 8px","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","fontWeight":"400","color":"#ff6b6b","borderBottom":"2px solid #2a2433"}}, [
                    "PROGRESS"
                  ]),
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"8px 12px","borderBottom":"2px dashed #2a2433"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("span", {style: {"width":"10px","height":"10px","background":"#ff4d4d"}}, []),
                        " ",
                        el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                            "Bosses beaten"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#f2e9d8"}}, [
                            txt("", r(v, "bosses"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"height":"8px","marginLeft":"20px","background":"#241e2e","border":"2px solid #000"}}, [
                        " ",
                        el("div", {style: css(cat("width: ", r(v, "bossPct"), "; height: 100%; background: #ff4d4d;"))}, []),
                        " "
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #2a2433"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#ff8a2b"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Best floor"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#f2e9d8"}}, [
                        txt("", r(v, "floor"), "")
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#ffc23d"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Prestige bonus"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#ffc23d"}}, [
                        txt("", r(v, "cred"), "")
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("section", {style: {"display":"flex","flexDirection":"column","background":"#17141f","border":"2px solid #3a3047","boxShadow":"4px 4px 0 #000"}}, [
                " ",
                el("h2", {style: {"margin":"0","padding":"10px 12px 8px","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","fontWeight":"400","color":"#ff5fa8","borderBottom":"2px solid #2a2433"}}, [
                    "CREW & TIME"
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #2a2433"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#ff5fa8"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Crew members"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#f2e9d8"}}, [
                        txt("", r(v, "crew"), "")
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px","borderBottom":"2px dashed #2a2433"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#b3aac2"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "This session"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#f2e9d8"}}, [
                        txt("", r(v, "play"), "")
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 12px"}}, [
                    " ",
                    el("span", {style: {"width":"10px","height":"10px","background":"#b3aac2"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Away since last login"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"24px","color":"#f2e9d8"}}, [
                        txt("", r(v, "away"), "")
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("p", {style: {"margin":"0","fontSize":"20px","color":"#9b93ab","textAlign":"center"}}, [
                "Nothing in this game is random-for-money. Every box shows its contents."
              ]),
            " "
          ]),
        " ",
        iff(v, "standalone", (v) => [
            el("nav", {"aria-label": "Main", style: {"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","background":"#14111c","borderTop":"2px solid #3a3047","padding":"6px 4px 14px"}}, [
                " ",
                el("a", {"href": "Game.dc.html", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#9b93ab"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "2", "y": "3", "width": "12", "height": "3", "fill": "currentColor"}, []),
                        el("rect", {"x": "3", "y": "6", "width": "10", "height": "8", "fill": "currentColor"}, []),
                        el("rect", {"x": "7", "y": "9", "width": "2", "height": "5", "fill": "#14111c"}, []),
                        el("rect", {"x": "4", "y": "8", "width": "2", "height": "2", "fill": "#14111c"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                        "Hustle"
                      ]),
                    " "
                  ]),
                " ",
                el("a", {"href": "Game.dc.html", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#9b93ab"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "6", "y": "2", "width": "4", "height": "1", "fill": "currentColor"}, []),
                        el("rect", {"x": "5", "y": "3", "width": "1", "height": "2", "fill": "currentColor"}, []),
                        el("rect", {"x": "10", "y": "3", "width": "1", "height": "2", "fill": "currentColor"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "currentColor"}, []),
                        el("rect", {"x": "7", "y": "8", "width": "2", "height": "2", "fill": "#14111c"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                        "Jobs"
                      ]),
                    " "
                  ]),
                " ",
                el("a", {"href": "Game.dc.html", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#9b93ab"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "3", "y": "3", "width": "4", "height": "4", "fill": "currentColor"}, []),
                        el("rect", {"x": "2", "y": "8", "width": "6", "height": "6", "fill": "currentColor"}, []),
                        el("rect", {"x": "9", "y": "4", "width": "4", "height": "4", "fill": "currentColor"}, []),
                        el("rect", {"x": "8", "y": "9", "width": "6", "height": "5", "fill": "currentColor"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                        "Crew"
                      ]),
                    " "
                  ]),
                " ",
                el("a", {"href": "Stash.dc.html", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#9b93ab"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "2", "y": "4", "width": "12", "height": "10", "fill": "currentColor"}, []),
                        el("rect", {"x": "2", "y": "7", "width": "12", "height": "1", "fill": "#14111c"}, []),
                        el("rect", {"x": "7", "y": "6", "width": "2", "height": "3", "fill": "#14111c"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                        "Stash"
                      ]),
                    " "
                  ]),
                " ",
                el("a", {"href": "Stats.dc.html", "aria-current": "page", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#ffb43a"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "1", "y": "7", "width": "3", "height": "3", "fill": "currentColor"}, []),
                        el("rect", {"x": "6", "y": "7", "width": "3", "height": "3", "fill": "currentColor"}, []),
                        el("rect", {"x": "11", "y": "7", "width": "3", "height": "3", "fill": "currentColor"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                        "More"
                      ]),
                    " "
                  ]),
                " "
              ])
          ])
      ])
  ];
}
