// Screen markup for Gift, converted from Gift.dc.html (design handoff v0.4) by tools/dc2tsx.mjs.
/* eslint-disable */
import { el, txt, iff, each, comp, r, cat, css, type Vals } from '../../runtime/tpl';

export default function render(v: Vals) {
  return [
    el("div", {style: css(cat("position: relative; width: 100%; max-width: 390px; height: ", r(v, "rootH"), "; box-sizing: border-box; background: ", r(v, "rootBg"), "; color: #f2e9d8; font-family: 'VT323', monospace; overflow: hidden;"))}, [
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
        iff(v, "standalone", (v) => [
            el("svg", {"viewBox": "0 0 390 844", "width": "390", "height": "844", "shape-rendering": "crispEdges", "aria-hidden": "true", style: {"position":"absolute","inset":"0"}}, [
                " ",
                el("rect", {"x": "0", "y": "0", "width": "390", "height": "844", "fill": "#130f26"}, []),
                " ",
                el("rect", {"x": "0", "y": "300", "width": "80", "height": "460", "fill": "#1a1530"}, []),
                " ",
                el("rect", {"x": "80", "y": "240", "width": "220", "height": "520", "fill": "#2a2140"}, []),
                " ",
                el("rect", {"x": "300", "y": "280", "width": "90", "height": "480", "fill": "#1d1836"}, []),
                " ",
                el("rect", {"x": "100", "y": "260", "width": "22", "height": "26", "fill": "#ffb43a", "opacity": "0.6"}, []),
                " ",
                el("rect", {"x": "150", "y": "260", "width": "22", "height": "26", "fill": "#ffb43a", "opacity": "0.6"}, []),
                " ",
                el("rect", {"x": "250", "y": "260", "width": "22", "height": "26", "fill": "#ff5fa8", "opacity": "0.5"}, []),
                " ",
                el("rect", {"x": "320", "y": "300", "width": "20", "height": "24", "fill": "#6fd3ff", "opacity": "0.5"}, []),
                " ",
                el("rect", {"x": "0", "y": "760", "width": "390", "height": "84", "fill": "#100e17"}, []),
                " ",
                el("rect", {"x": "0", "y": "0", "width": "390", "height": "844", "fill": "#05040a", "opacity": "0.78"}, []),
                " "
              ])
          ]),
        " ",
        el("div", {"role": "dialog", "aria-labelledby": "gift-title", style: {"position":"absolute","left":"20px","right":"20px","top":"92px","display":"flex","flexDirection":"column","background":"#17141f","border":"3px solid #ffb43a","boxShadow":"6px 6px 0 #000"}}, [
            " ",
            el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"6px","padding":"18px 16px 14px","background":"#211c2b","borderBottom":"3px solid #000"}}, [
                " ",
                el("h2", {"id": "gift-title", style: {"margin":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"13px","fontWeight":"400","color":"#ffb43a","textAlign":"center","lineHeight":"1.5"}}, [
                    "WHILE YOU WERE AWAY"
                  ]),
                " ",
                el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#d6cde3"}}, [
                    "3h 15m · your crew kept hustling"
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"14px 14px 6px"}}, [
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#0f0d16","border":"2px solid #2a2433"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 8 8", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "0", "y": "2", "width": "8", "height": "5", "fill": "#2c8a45"}, []),
                        el("rect", {"x": "1", "y": "1", "width": "7", "height": "5", "fill": "#5be37a"}, []),
                        el("rect", {"x": "4", "y": "2", "width": "2", "height": "3", "fill": "#2c8a45"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Cash"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"26px","lineHeight":"1","color":"#5be37a"}}, [
                        "+$184.2K"
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#0f0d16","border":"2px solid #2a2433"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 8 8", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "2", "y": "1", "width": "4", "height": "1", "fill": "#bdeeff"}, []),
                        el("rect", {"x": "1", "y": "2", "width": "6", "height": "2", "fill": "#6fd3ff"}, []),
                        el("rect", {"x": "2", "y": "4", "width": "4", "height": "1", "fill": "#3aa0d6"}, []),
                        el("rect", {"x": "3", "y": "5", "width": "2", "height": "1", "fill": "#3aa0d6"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Diamonds"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"26px","lineHeight":"1","color":"#6fd3ff"}}, [
                        "+40"
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#0f0d16","border":"2px solid #2a2433"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "11", "fill": "#1a1622"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "#7d7a8a"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "1", "fill": "#a9a6b5"}, []),
                        el("rect", {"x": "2", "y": "8", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                        el("rect", {"x": "7", "y": "7", "width": "2", "height": "3", "fill": "#ffc23d"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Street Crate"
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"26px","lineHeight":"1","color":"#f2e9d8"}}, [
                        "×2"
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#0f0d16","border":"2px solid #2a2433"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "0", "y": "3", "width": "16", "height": "11", "fill": "#1a1622"}, []),
                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "9", "fill": "#e8dcc0"}, []),
                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "2", "fill": "#4c8dff"}, []),
                        el("rect", {"x": "2", "y": "7", "width": "5", "height": "5", "fill": "#8a7a9a"}, []),
                        el("rect", {"x": "3", "y": "8", "width": "3", "height": "3", "fill": "#d9a066"}, []),
                        el("rect", {"x": "3", "y": "8", "width": "3", "height": "1", "fill": "#3a2a20"}, []),
                        el("rect", {"x": "8", "y": "7", "width": "6", "height": "1", "fill": "#6b6178"}, []),
                        el("rect", {"x": "8", "y": "9", "width": "5", "height": "1", "fill": "#6b6178"}, []),
                        el("rect", {"x": "8", "y": "11", "width": "3", "height": "1", "fill": "#ff5fa8"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","color":"#d6cde3"}}, [
                        "Fake ID"
                      ]),
                    " ",
                    el("span", {style: {"display":"flex","alignItems":"center","gap":"4px","padding":"2px 6px","border":"2px solid #3a3047","fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                        " ",
                        el("svg", {"viewBox": "0 0 8 8", "width": "10", "height": "10", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "2", "y": "0", "width": "4", "height": "1", "fill": "currentColor"}, []),
                            el("rect", {"x": "1", "y": "1", "width": "1", "height": "1", "fill": "currentColor"}, []),
                            el("rect", {"x": "6", "y": "1", "width": "1", "height": "1", "fill": "currentColor"}, []),
                            el("rect", {"x": "0", "y": "2", "width": "1", "height": "4", "fill": "currentColor"}, []),
                            el("rect", {"x": "7", "y": "2", "width": "1", "height": "4", "fill": "currentColor"}, []),
                            el("rect", {"x": "1", "y": "6", "width": "1", "height": "1", "fill": "currentColor"}, []),
                            el("rect", {"x": "6", "y": "6", "width": "1", "height": "1", "fill": "currentColor"}, []),
                            el("rect", {"x": "2", "y": "7", "width": "4", "height": "1", "fill": "currentColor"}, []),
                            el("rect", {"x": "4", "y": "2", "width": "1", "height": "3", "fill": "currentColor"}, []),
                            el("rect", {"x": "5", "y": "4", "width": "1", "height": "1", "fill": "currentColor"}, [])
                          ]),
                        " 2 MIN "
                      ]),
                    " ",
                    el("span", {style: {"marginLeft":"auto","fontSize":"26px","lineHeight":"1","color":"#f2e9d8"}}, [
                        "×1"
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"padding":"10px 2px 8px"}}, [
                    " ",
                    el("div", {"className": "holo", style: {"position":"relative","padding":"3px","transform":"rotate(-2.5deg)","boxShadow":"5px 5px 0 #000"}}, [
                        " ",
                        el("div", {style: {"position":"relative","overflow":"hidden","display":"flex","alignItems":"center","gap":"12px","padding":"10px 12px","background":"#1d1028"}}, [
                            " ",
                            el("div", {"className": "glint", style: {"position":"absolute","top":"-10px","bottom":"-10px","width":"18px","background":"rgba(255,255,255,.16)","transform":"skewX(-20deg)"}}, []),
                            " ",
                            el("svg", {"viewBox": "0 0 16 16", "width": "48", "height": "48", "shape-rendering": "crispEdges", "role": "img", "aria-label": "Lucky Sticker badge"}, [
                                el("rect", {"x": "4", "y": "0", "width": "8", "height": "1", "fill": "#1a1622"}, []),
                                el("rect", {"x": "2", "y": "1", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                                el("rect", {"x": "1", "y": "2", "width": "14", "height": "1", "fill": "#1a1622"}, []),
                                el("rect", {"x": "0", "y": "3", "width": "16", "height": "10", "fill": "#1a1622"}, []),
                                el("rect", {"x": "1", "y": "13", "width": "14", "height": "1", "fill": "#1a1622"}, []),
                                el("rect", {"x": "2", "y": "14", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                                el("rect", {"x": "4", "y": "15", "width": "8", "height": "1", "fill": "#1a1622"}, []),
                                el("g", {"fill": "#ff5fd0"}, [
                                    el("rect", {"x": "5", "y": "1", "width": "6", "height": "1"}, []),
                                    el("rect", {"x": "3", "y": "2", "width": "10", "height": "1"}, []),
                                    el("rect", {"x": "2", "y": "3", "width": "12", "height": "1"}, []),
                                    el("rect", {"x": "1", "y": "4", "width": "14", "height": "8"}, []),
                                    el("rect", {"x": "2", "y": "12", "width": "12", "height": "1"}, []),
                                    el("rect", {"x": "3", "y": "13", "width": "10", "height": "1"}, []),
                                    el("rect", {"x": "5", "y": "14", "width": "6", "height": "1"}, [])
                                  ]),
                                el("rect", {"x": "3", "y": "3", "width": "3", "height": "2", "fill": "#6fd3ff"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "3", "fill": "#6fd3ff"}, []),
                                el("rect", {"x": "11", "y": "10", "width": "3", "height": "2", "fill": "#ffc23d"}, []),
                                el("rect", {"x": "10", "y": "12", "width": "2", "height": "1", "fill": "#ffc23d"}, []),
                                el("g", {"fill": "#fff4d6"}, [
                                    el("rect", {"x": "7", "y": "4", "width": "2", "height": "2"}, []),
                                    el("rect", {"x": "4", "y": "6", "width": "8", "height": "1"}, []),
                                    el("rect", {"x": "5", "y": "7", "width": "6", "height": "1"}, []),
                                    el("rect", {"x": "6", "y": "8", "width": "4", "height": "1"}, []),
                                    el("rect", {"x": "5", "y": "9", "width": "2", "height": "1"}, []),
                                    el("rect", {"x": "9", "y": "9", "width": "2", "height": "1"}, []),
                                    el("rect", {"x": "4", "y": "10", "width": "2", "height": "1"}, []),
                                    el("rect", {"x": "10", "y": "10", "width": "2", "height": "1"}, [])
                                  ])
                              ]),
                            " ",
                            el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px","flex":"1"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ff8fe0"}}, [
                                    "LUCKY STICKER"
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#5be37a"}}, [
                                    "+0.5% Permanent Income"
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                    "Sticks to your boss card. Forever."
                                  ]),
                                " "
                              ]),
                            " ",
                            el("span", {style: {"position":"absolute","right":"0","bottom":"0","width":"0","height":"0","borderStyle":"solid","borderWidth":"0 0 14px 14px","borderColor":"transparent transparent #f2e9d8 transparent"}}, []),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"position":"absolute","left":"10px","top":"-12px","padding":"3px 6px","background":"#ff5fd0","color":"#1a0a16","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","border":"2px solid #000"}}, [
                            "RARE FIND · PERMANENT"
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"10px","padding":"8px 14px 16px"}}, [
                " ",
                iff(v, "open", (v) => [
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "collect"), style: {"width":"100%","minHeight":"54px","background":"#ffb43a","color":"#1a1205","border":"2px solid #000","boxShadow":"inset 0 -4px 0 #c47f12, 3px 3px 0 #000","cursor":"pointer","fontFamily":"'Press Start 2P', monospace","fontSize":"13px"}}, [
                        "COLLECT ALL"
                      ]),
                    " "
                  ]),
                " ",
                iff(v, "done", (v) => [
                    " ",
                    el("a", {"href": "Game.dc.html", "onClick": r(v, "close"), style: {"width":"100%","minHeight":"54px","boxSizing":"border-box","display":"flex","alignItems":"center","justifyContent":"center","background":"#1a2a1f","color":"#5be37a","border":"2px solid #5be37a","boxShadow":"3px 3px 0 #000","textDecoration":"none","fontFamily":"'Press Start 2P', monospace","fontSize":"11px"}}, [
                        "COLLECTED · BACK TO HUSTLE"
                      ]),
                    " "
                  ]),
                " ",
                el("a", {"href": "Game.dc.html", style: {"fontSize":"20px"}}, [
                    "Got a code? Redeem it"
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        el("p", {style: {"position":"absolute","left":"20px","right":"20px","bottom":"28px","margin":"0","fontSize":"19px","lineHeight":"1.2","color":"#9b93ab","textAlign":"center"}}, [
            "Stickers last forever. Items like the Fake ID run on a timer once you use them."
          ])
      ])
  ];
}
