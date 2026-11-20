// Screen markup for Stash, converted from Stash.dc.html (design handoff v0.4) by tools/dc2tsx.mjs.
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
        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"16px 14px 12px","borderBottom":"2px solid #3a3047"}}, [
            " ",
            el("h1", {style: {"margin":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"16px","fontWeight":"400","color":"#ffb43a"}}, [
                "STASH"
              ]),
            " ",
            el("div", {style: {"marginLeft":"auto","display":"flex","alignItems":"center","gap":"6px","background":"#17141f","border":"2px solid #3a3047","padding":"4px 8px","boxShadow":"3px 3px 0 #000"}}, [
                " ",
                el("svg", {"viewBox": "0 0 8 8", "width": "14", "height": "14", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "2", "y": "1", "width": "4", "height": "1", "fill": "#bdeeff"}, []),
                    el("rect", {"x": "1", "y": "2", "width": "6", "height": "2", "fill": "#6fd3ff"}, []),
                    el("rect", {"x": "2", "y": "4", "width": "4", "height": "1", "fill": "#3aa0d6"}, []),
                    el("rect", {"x": "3", "y": "5", "width": "2", "height": "1", "fill": "#3aa0d6"}, [])
                  ]),
                " ",
                el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#6fd3ff"}}, [
                    txt("", r(v, "gemsText"), "")
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"12px 14px 0","flex":"1","minHeight":"0"}}, [
            " ",
            el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                " ",
                el("h2", {style: {"margin":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","fontWeight":"400","color":"#b3aac2"}}, [
                    "HEAT METER"
                  ]),
                " ",
                el("span", {style: {"fontSize":"18px","color":"#9b93ab"}}, [
                    "Fills with every box you open"
                  ]),
                " "
              ]),
            " ",
            el("div", {"className": r(v, "smallCls"), style: {"position":"relative","display":"flex","flexDirection":"column","gap":"8px","padding":"10px 12px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"4px 4px 0 #000"}}, [
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "28", "height": "28", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("g", {"fill": "#ff4d4d"}, [
                            el("rect", {"x": "7", "y": "1", "width": "1", "height": "1"}, []),
                            el("rect", {"x": "7", "y": "2", "width": "2", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "3", "width": "3", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "4", "width": "4", "height": "1"}, []),
                            el("rect", {"x": "3", "y": "4", "width": "1", "height": "2"}, []),
                            el("rect", {"x": "5", "y": "5", "width": "5", "height": "1"}, []),
                            el("rect", {"x": "4", "y": "6", "width": "7", "height": "1"}, []),
                            el("rect", {"x": "3", "y": "7", "width": "9", "height": "1"}, []),
                            el("rect", {"x": "3", "y": "8", "width": "10", "height": "4"}, []),
                            el("rect", {"x": "4", "y": "12", "width": "8", "height": "1"}, []),
                            el("rect", {"x": "5", "y": "13", "width": "6", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "14", "width": "4", "height": "1"}, [])
                          ]),
                        el("g", {"fill": "#ff8a2b"}, [
                            el("rect", {"x": "7", "y": "6", "width": "2", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "7", "width": "4", "height": "1"}, []),
                            el("rect", {"x": "5", "y": "8", "width": "6", "height": "4"}, []),
                            el("rect", {"x": "6", "y": "12", "width": "4", "height": "1"}, [])
                          ]),
                        el("g", {"fill": "#ffd36a"}, [
                            el("rect", {"x": "7", "y": "9", "width": "2", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "10", "width": "4", "height": "2"}, []),
                            el("rect", {"x": "7", "y": "12", "width": "2", "height": "1"}, [])
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"2px","flex":"1"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8"}}, [
                            "Heat Meter"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#9b93ab"}}, [
                            "Fills often · always gives 1 Fake ID"
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","padding":"4px 6px","color":"#0b0a12","background":"#4c8dff"}}, [
                        "FIXED"
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                    " ",
                    el("div", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"4px"}}, [
                        " ",
                        el("div", {style: {"height":"16px","background":"#241e2e","border":"2px solid #000","position":"relative"}}, [
                            " ",
                            el("div", {style: css(r(v, "smallFillStyle"))}, []),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"20px","lineHeight":"1","color":"#d6cde3"}}, [
                            txt("", r(v, "smallText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "claimSmall"), style: css(r(v, "smallBtnStyle"))}, [
                        "CLAIM"
                      ]),
                    " "
                  ]),
                " ",
                iff(v, "flashSmall", (v) => [
                    " ",
                    el("div", {"className": "pop", style: {"position":"absolute","inset":"0","display":"flex","alignItems":"center","justifyContent":"center","gap":"10px","background":"rgba(11,10,18,.92)","border":"2px solid #4c8dff"}}, [
                        " ",
                        el("svg", {"viewBox": "0 0 16 16", "width": "32", "height": "32", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "0", "y": "3", "width": "16", "height": "11", "fill": "#1a1622"}, []),
                            el("rect", {"x": "1", "y": "4", "width": "14", "height": "9", "fill": "#e8dcc0"}, []),
                            el("rect", {"x": "1", "y": "4", "width": "14", "height": "2", "fill": "#4c8dff"}, []),
                            el("rect", {"x": "2", "y": "7", "width": "5", "height": "5", "fill": "#8a7a9a"}, []),
                            el("rect", {"x": "3", "y": "8", "width": "3", "height": "3", "fill": "#d9a066"}, []),
                            el("rect", {"x": "3", "y": "8", "width": "3", "height": "1", "fill": "#3a2a20"}, []),
                            el("rect", {"x": "3", "y": "9", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "5", "y": "9", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "2", "y": "11", "width": "5", "height": "1", "fill": "#2f2a44"}, []),
                            el("rect", {"x": "8", "y": "7", "width": "6", "height": "1", "fill": "#6b6178"}, []),
                            el("rect", {"x": "8", "y": "9", "width": "5", "height": "1", "fill": "#6b6178"}, []),
                            el("rect", {"x": "8", "y": "11", "width": "3", "height": "1", "fill": "#ff5fa8"}, [])
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"11px","color":"#8fb6ff"}}, [
                            "+1 FAKE ID"
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("div", {"className": r(v, "bigCls"), style: {"position":"relative","display":"flex","flexDirection":"column","gap":"8px","padding":"10px 12px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"4px 4px 0 #000"}}, [
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "36", "height": "36", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("g", {"fill": "#ff4d4d"}, [
                            el("rect", {"x": "7", "y": "1", "width": "1", "height": "1"}, []),
                            el("rect", {"x": "7", "y": "2", "width": "2", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "3", "width": "3", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "4", "width": "4", "height": "1"}, []),
                            el("rect", {"x": "3", "y": "4", "width": "1", "height": "2"}, []),
                            el("rect", {"x": "5", "y": "5", "width": "5", "height": "1"}, []),
                            el("rect", {"x": "4", "y": "6", "width": "7", "height": "1"}, []),
                            el("rect", {"x": "3", "y": "7", "width": "9", "height": "1"}, []),
                            el("rect", {"x": "3", "y": "8", "width": "10", "height": "4"}, []),
                            el("rect", {"x": "4", "y": "12", "width": "8", "height": "1"}, []),
                            el("rect", {"x": "5", "y": "13", "width": "6", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "14", "width": "4", "height": "1"}, [])
                          ]),
                        el("g", {"fill": "#ff8a2b"}, [
                            el("rect", {"x": "7", "y": "6", "width": "2", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "7", "width": "4", "height": "1"}, []),
                            el("rect", {"x": "5", "y": "8", "width": "6", "height": "4"}, []),
                            el("rect", {"x": "6", "y": "12", "width": "4", "height": "1"}, [])
                          ]),
                        el("g", {"fill": "#ffd36a"}, [
                            el("rect", {"x": "7", "y": "9", "width": "2", "height": "1"}, []),
                            el("rect", {"x": "6", "y": "10", "width": "4", "height": "2"}, []),
                            el("rect", {"x": "7", "y": "12", "width": "2", "height": "1"}, [])
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"2px","flex":"1"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8"}}, [
                            "Big Heat"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#9b93ab"}}, [
                            "Fills slowly · always gives 1 Vault Box"
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","padding":"4px 6px","color":"#0b0a12","background":"#a35cff"}}, [
                        "FIXED"
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                    " ",
                    el("div", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"4px"}}, [
                        " ",
                        el("div", {style: {"height":"22px","background":"#241e2e","border":"2px solid #000","position":"relative"}}, [
                            " ",
                            el("div", {style: css(r(v, "bigFillStyle"))}, []),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"20px","lineHeight":"1","color":"#d6cde3"}}, [
                            txt("", r(v, "bigText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "claimBig"), style: css(r(v, "bigBtnStyle"))}, [
                        "CLAIM"
                      ]),
                    " "
                  ]),
                " ",
                iff(v, "flashBig", (v) => [
                    " ",
                    el("div", {"className": "pop", style: {"position":"absolute","inset":"0","display":"flex","alignItems":"center","justifyContent":"center","gap":"10px","background":"rgba(11,10,18,.92)","border":"2px solid #a35cff"}}, [
                        " ",
                        el("svg", {"viewBox": "0 0 16 16", "width": "36", "height": "36", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "1", "y": "4", "width": "14", "height": "11", "fill": "#1a1622"}, []),
                            el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "#a35cff"}, []),
                            el("rect", {"x": "2", "y": "5", "width": "12", "height": "1", "fill": "#c99bff"}, []),
                            el("rect", {"x": "2", "y": "8", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "7", "y": "7", "width": "2", "height": "3", "fill": "#ffc23d"}, []),
                            el("rect", {"x": "0", "y": "1", "width": "1", "height": "2", "fill": "#ffd36a"}, []),
                            el("rect", {"x": "15", "y": "1", "width": "1", "height": "2", "fill": "#ffd36a"}, []),
                            el("rect", {"x": "7", "y": "0", "width": "2", "height": "2", "fill": "#ffd36a"}, [])
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"11px","color":"#c99bff"}}, [
                            "+1 VAULT BOX"
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline","marginTop":"4px"}}, [
                " ",
                el("h2", {style: {"margin":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","fontWeight":"400","color":"#b3aac2"}}, [
                    "CONSUMABLES"
                  ]),
                " ",
                el("span", {style: {"fontSize":"18px","color":"#9b93ab"}}, [
                    "Timed buffs"
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","gap":"9px"}}, [
                " ",
                each(v, "slots", "s", (v) => [
                    " ",
                    iff(v, "s.isEmpty", (v) => [
                        " ",
                        el("div", {"aria-label": "Empty slot", style: {"width":"52px","height":"52px","boxSizing":"border-box","border":"3px dashed #3a3047","display":"flex","alignItems":"center","justifyContent":"center","color":"#4a4058","fontSize":"28px"}}, [
                            "+"
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "s.isItem", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px"}}, [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "s.pick"), "aria-label": r(v, "s.label"), "aria-pressed": r(v, "s.selected"), style: css(r(v, "s.boxStyle"))}, [
                                " ",
                                iff(v, "s.isId", (v) => [
                                    " ",
                                    el("svg", {"viewBox": "0 0 16 16", "width": "34", "height": "34", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                        el("rect", {"x": "0", "y": "3", "width": "16", "height": "11", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "9", "fill": "#e8dcc0"}, []),
                                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "2", "fill": "#4c8dff"}, []),
                                        el("rect", {"x": "2", "y": "7", "width": "5", "height": "5", "fill": "#8a7a9a"}, []),
                                        el("rect", {"x": "3", "y": "8", "width": "3", "height": "3", "fill": "#d9a066"}, []),
                                        el("rect", {"x": "3", "y": "8", "width": "3", "height": "1", "fill": "#3a2a20"}, []),
                                        el("rect", {"x": "3", "y": "9", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "5", "y": "9", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "2", "y": "11", "width": "5", "height": "1", "fill": "#2f2a44"}, []),
                                        el("rect", {"x": "8", "y": "7", "width": "6", "height": "1", "fill": "#6b6178"}, []),
                                        el("rect", {"x": "8", "y": "9", "width": "5", "height": "1", "fill": "#6b6178"}, []),
                                        el("rect", {"x": "8", "y": "11", "width": "3", "height": "1", "fill": "#ff5fa8"}, [])
                                      ]),
                                    " "
                                  ]),
                                " ",
                                iff(v, "s.isPhone", (v) => [
                                    " ",
                                    el("svg", {"viewBox": "0 0 16 16", "width": "34", "height": "34", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                        el("rect", {"x": "10", "y": "0", "width": "1", "height": "3", "fill": "#8a8299"}, []),
                                        el("rect", {"x": "4", "y": "2", "width": "8", "height": "14", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "5", "y": "3", "width": "6", "height": "5", "fill": "#4a4558"}, []),
                                        el("rect", {"x": "6", "y": "4", "width": "4", "height": "3", "fill": "#5be37a"}, []),
                                        el("rect", {"x": "6", "y": "4", "width": "1", "height": "1", "fill": "#c8ffd4"}, []),
                                        el("rect", {"x": "5", "y": "8", "width": "6", "height": "1", "fill": "#2a2633"}, []),
                                        el("rect", {"x": "5", "y": "9", "width": "6", "height": "6", "fill": "#4a4558"}, []),
                                        el("rect", {"x": "7", "y": "10", "width": "2", "height": "1", "fill": "#ffb43a"}, []),
                                        el("rect", {"x": "6", "y": "12", "width": "1", "height": "1", "fill": "#c9c4d6"}, []),
                                        el("rect", {"x": "9", "y": "12", "width": "1", "height": "1", "fill": "#c9c4d6"}, []),
                                        el("rect", {"x": "6", "y": "14", "width": "1", "height": "1", "fill": "#c9c4d6"}, []),
                                        el("rect", {"x": "9", "y": "14", "width": "1", "height": "1", "fill": "#c9c4d6"}, [])
                                      ]),
                                    " "
                                  ]),
                                " ",
                                iff(v, "s.isCharm", (v) => [
                                    " ",
                                    el("svg", {"viewBox": "0 0 16 16", "width": "34", "height": "34", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                        el("rect", {"x": "2", "y": "1", "width": "5", "height": "12", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "9", "y": "1", "width": "5", "height": "12", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "3", "y": "11", "width": "10", "height": "3", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "4", "y": "13", "width": "8", "height": "2", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "3", "y": "2", "width": "3", "height": "10", "fill": "#ffc23d"}, []),
                                        el("rect", {"x": "10", "y": "2", "width": "3", "height": "10", "fill": "#ffc23d"}, []),
                                        el("rect", {"x": "4", "y": "11", "width": "8", "height": "2", "fill": "#ffc23d"}, []),
                                        el("rect", {"x": "5", "y": "13", "width": "6", "height": "1", "fill": "#c98a1a"}, []),
                                        el("rect", {"x": "5", "y": "2", "width": "1", "height": "10", "fill": "#c98a1a"}, []),
                                        el("rect", {"x": "12", "y": "2", "width": "1", "height": "10", "fill": "#c98a1a"}, []),
                                        el("rect", {"x": "3", "y": "2", "width": "1", "height": "4", "fill": "#fff0b8"}, []),
                                        el("rect", {"x": "4", "y": "4", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "4", "y": "7", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "11", "y": "4", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "11", "y": "7", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                                        el("rect", {"x": "14", "y": "12", "width": "1", "height": "3", "fill": "#fff4d6"}, []),
                                        el("rect", {"x": "13", "y": "13", "width": "3", "height": "1", "fill": "#fff4d6"}, [])
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("span", {style: {"position":"absolute","right":"-2px","bottom":"-2px","padding":"0 3px","background":"#0b0a12","border":"2px solid #000","fontFamily":"'VT323', monospace","fontSize":"18px","lineHeight":"16px","color":"#f2e9d8"}}, [
                                    txt("", r(v, "s.countText"), "")
                                  ]),
                                " ",
                                iff(v, "s.active", (v) => [
                                    " ",
                                    el("span", {style: {"position":"absolute","left":"-3px","top":"-10px","padding":"0 3px","background":"#ffb43a","color":"#1a1205","border":"2px solid #000","fontFamily":"'VT323', monospace","fontSize":"17px","lineHeight":"14px"}}, [
                                        txt("", r(v, "s.timer"), "")
                                      ]),
                                    " "
                                  ]),
                                " "
                              ]),
                            " ",
                            el("div", {style: {"height":"4px","background":"#241e2e"}}, [
                                " ",
                                el("div", {style: css(r(v, "s.barStyle"))}, []),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","gap":"12px","alignItems":"center","padding":"10px 12px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"4px 4px 0 #000"}}, [
                " ",
                el("div", {style: css(r(v, "selTileStyle"))}, [
                    " ",
                    iff(v, "selIsId", (v) => [
                        " ",
                        el("svg", {"viewBox": "0 0 16 16", "width": "44", "height": "44", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "0", "y": "3", "width": "16", "height": "11", "fill": "#1a1622"}, []),
                            el("rect", {"x": "1", "y": "4", "width": "14", "height": "9", "fill": "#e8dcc0"}, []),
                            el("rect", {"x": "1", "y": "4", "width": "14", "height": "2", "fill": "#4c8dff"}, []),
                            el("rect", {"x": "2", "y": "7", "width": "5", "height": "5", "fill": "#8a7a9a"}, []),
                            el("rect", {"x": "3", "y": "8", "width": "3", "height": "3", "fill": "#d9a066"}, []),
                            el("rect", {"x": "3", "y": "8", "width": "3", "height": "1", "fill": "#3a2a20"}, []),
                            el("rect", {"x": "3", "y": "9", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "5", "y": "9", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "2", "y": "11", "width": "5", "height": "1", "fill": "#2f2a44"}, []),
                            el("rect", {"x": "8", "y": "7", "width": "6", "height": "1", "fill": "#6b6178"}, []),
                            el("rect", {"x": "8", "y": "9", "width": "5", "height": "1", "fill": "#6b6178"}, []),
                            el("rect", {"x": "8", "y": "11", "width": "3", "height": "1", "fill": "#ff5fa8"}, [])
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "selIsPhone", (v) => [
                        " ",
                        el("svg", {"viewBox": "0 0 16 16", "width": "44", "height": "44", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "10", "y": "0", "width": "1", "height": "3", "fill": "#8a8299"}, []),
                            el("rect", {"x": "4", "y": "2", "width": "8", "height": "14", "fill": "#1a1622"}, []),
                            el("rect", {"x": "5", "y": "3", "width": "6", "height": "5", "fill": "#4a4558"}, []),
                            el("rect", {"x": "6", "y": "4", "width": "4", "height": "3", "fill": "#5be37a"}, []),
                            el("rect", {"x": "6", "y": "4", "width": "1", "height": "1", "fill": "#c8ffd4"}, []),
                            el("rect", {"x": "5", "y": "8", "width": "6", "height": "1", "fill": "#2a2633"}, []),
                            el("rect", {"x": "5", "y": "9", "width": "6", "height": "6", "fill": "#4a4558"}, []),
                            el("rect", {"x": "7", "y": "10", "width": "2", "height": "1", "fill": "#ffb43a"}, []),
                            el("rect", {"x": "6", "y": "12", "width": "1", "height": "1", "fill": "#c9c4d6"}, []),
                            el("rect", {"x": "9", "y": "12", "width": "1", "height": "1", "fill": "#c9c4d6"}, []),
                            el("rect", {"x": "6", "y": "14", "width": "1", "height": "1", "fill": "#c9c4d6"}, []),
                            el("rect", {"x": "9", "y": "14", "width": "1", "height": "1", "fill": "#c9c4d6"}, [])
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "selIsCharm", (v) => [
                        " ",
                        el("svg", {"viewBox": "0 0 16 16", "width": "44", "height": "44", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "2", "y": "1", "width": "5", "height": "12", "fill": "#1a1622"}, []),
                            el("rect", {"x": "9", "y": "1", "width": "5", "height": "12", "fill": "#1a1622"}, []),
                            el("rect", {"x": "3", "y": "11", "width": "10", "height": "3", "fill": "#1a1622"}, []),
                            el("rect", {"x": "4", "y": "13", "width": "8", "height": "2", "fill": "#1a1622"}, []),
                            el("rect", {"x": "3", "y": "2", "width": "3", "height": "10", "fill": "#ffc23d"}, []),
                            el("rect", {"x": "10", "y": "2", "width": "3", "height": "10", "fill": "#ffc23d"}, []),
                            el("rect", {"x": "4", "y": "11", "width": "8", "height": "2", "fill": "#ffc23d"}, []),
                            el("rect", {"x": "5", "y": "13", "width": "6", "height": "1", "fill": "#c98a1a"}, []),
                            el("rect", {"x": "5", "y": "2", "width": "1", "height": "10", "fill": "#c98a1a"}, []),
                            el("rect", {"x": "12", "y": "2", "width": "1", "height": "10", "fill": "#c98a1a"}, []),
                            el("rect", {"x": "3", "y": "2", "width": "1", "height": "4", "fill": "#fff0b8"}, []),
                            el("rect", {"x": "4", "y": "4", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "4", "y": "7", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "11", "y": "4", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "11", "y": "7", "width": "1", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "14", "y": "12", "width": "1", "height": "3", "fill": "#fff4d6"}, []),
                            el("rect", {"x": "13", "y": "13", "width": "3", "height": "1", "fill": "#fff4d6"}, [])
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"3px","flex":"1","minWidth":"0"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8"}}, [
                            txt("", r(v, "sel.name"), "")
                          ]),
                        " ",
                        el("span", {style: css(r(v, "selTagStyle"))}, [
                            txt("", r(v, "sel.rarity"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","lineHeight":"1.05","color":"#d6cde3"}}, [
                        txt("", r(v, "sel.effect"), "")
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"19px","lineHeight":"1","color":"#9b93ab"}}, [
                        txt("", r(v, "selStatus"), "")
                      ]),
                    " "
                  ]),
                " ",
                el("button", {"type": "button", "onClick": r(v, "useSel"), style: css(r(v, "useBtnStyle"))}, [
                    txt("", r(v, "useLabel"), "")
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline","marginTop":"4px"}}, [
                " ",
                el("h2", {style: {"margin":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","fontWeight":"400","color":"#b3aac2"}}, [
                    "SUPPLY BOXES"
                  ]),
                " ",
                el("span", {style: {"fontSize":"18px","color":"#9b93ab"}}, [
                    "Same contents every time"
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px"}}, [
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "30", "height": "30", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "11", "fill": "#1a1622"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "#7d7a8a"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "1", "fill": "#a9a6b5"}, []),
                        el("rect", {"x": "2", "y": "8", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                        el("rect", {"x": "7", "y": "7", "width": "2", "height": "3", "fill": "#ffc23d"}, [])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","flex":"1"}}, [
                        " ",
                        el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                            "Street Box"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#a9a6b5"}}, [
                            txt("25 diamonds + Fake ID · ×", r(v, "street"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "openStreet"), style: css(r(v, "streetBtnStyle"))}, [
                        "OPEN"
                      ]),
                    iff(v, "street10", (v) => [
                        el("button", {"type": "button", "aria-label": "Open 10", "onClick": r(v, "openStreet10"), style: css(r(v, "tenBtnStyle"))}, [
                            "×10"
                          ])
                      ]),
                    " "
                  ]),
                " ",
                el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 16 16", "width": "30", "height": "30", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "1", "y": "4", "width": "14", "height": "11", "fill": "#1a1622"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "#a35cff"}, []),
                        el("rect", {"x": "2", "y": "5", "width": "12", "height": "1", "fill": "#c99bff"}, []),
                        el("rect", {"x": "2", "y": "8", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                        el("rect", {"x": "7", "y": "7", "width": "2", "height": "3", "fill": "#ffc23d"}, [])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","flex":"1"}}, [
                        " ",
                        el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                            "Vault Box"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#c99bff"}}, [
                            txt("100 diamonds + Burner Phone · ×", r(v, "vault"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "openVault"), style: css(r(v, "vaultBtnStyle"))}, [
                        "OPEN"
                      ]),
                    iff(v, "vault10", (v) => [
                        el("button", {"type": "button", "aria-label": "Open 10", "onClick": r(v, "openVault10"), style: css(r(v, "tenBtnStyle"))}, [
                            "×10"
                          ])
                      ]),
                    " "
                  ]),
                " ",
                iff(v, "hasGold", (v) => [
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("svg", {"viewBox": "0 0 16 16", "width": "30", "height": "30", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                            el("rect", {"x": "1", "y": "4", "width": "14", "height": "11", "fill": "#1a1622"}, []),
                            el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "#ffc23d"}, []),
                            el("rect", {"x": "2", "y": "5", "width": "12", "height": "1", "fill": "#ffe39a"}, []),
                            el("rect", {"x": "2", "y": "8", "width": "12", "height": "1", "fill": "#1a1622"}, []),
                            el("rect", {"x": "7", "y": "7", "width": "2", "height": "3", "fill": "#f2e9d8"}, [])
                          ]),
                        el("div", {style: {"display":"flex","flexDirection":"column","flex":"1"}}, [
                            el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                                "Gold Box"
                              ]),
                            el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#ffd36a"}}, [
                                txt("400 diamonds + Rep Crystal · ×", r(v, "gold"), "")
                              ])
                          ]),
                        el("button", {"type": "button", "onClick": r(v, "openGold"), style: css(r(v, "goldBtnStyle"))}, [
                            "OPEN"
                          ])
                      ])
                  ]),
                " ",
                el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#9b93ab","minHeight":"18px"}}, [
                    txt("", r(v, "dropText"), "")
                  ]),
                " "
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
                        "Bench"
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
                el("a", {"href": "Stash.dc.html", "aria-current": "page", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#ffb43a"}}, [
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
                el("a", {"href": "Stats.dc.html", style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"2px","minHeight":"48px","justifyContent":"center","textDecoration":"none","color":"#9b93ab"}}, [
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
