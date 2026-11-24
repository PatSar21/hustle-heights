// Screen markup for Game, converted from Game.dc.html (design handoff v0.4) by tools/dc2tsx.mjs.
/* eslint-disable */
import { el, txt, iff, each, comp, r, cat, css, type Vals } from '../../runtime/tpl';

export default function render(v: Vals) {
  return [
    el("div", {"data-screen-label": "Hustle Heights", style: {"position":"relative","width":"390px","height":"844px","boxSizing":"border-box","background":"#0b0a12","color":"#f2e9d8","fontFamily":"'VT323', monospace","display":"flex","flexDirection":"column","overflow":"hidden"}}, [
        " ",
        el("div", {style: {"visibility":"hidden","height":"34px","flex":"none","display":"flex","alignItems":"center","justifyContent":"space-between","padding":"0 24px","fontFamily":"'Press Start 2P', monospace","fontSize":"10px"}}, [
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
          ]),
        " ",
        el("div", {style: {"display":"flex","alignItems":"center","gap":"6px","padding":"2px 12px 8px","flex":"none"}}, [
            " ",
            el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","position":"relative","width":"44px","height":"40px","flex":"none","background":"#211c2b","border":"2px solid #ffb43a","boxShadow":"3px 3px 0 #000"}}, [
                " ",
                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#b3aac2"}}, [
                    "LV"
                  ]),
                " ",
                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#ffb43a"}}, [
                    txt("", r(v, "lvl"), "")
                  ]),
                " ",
                el("span", {style: {"position":"absolute","left":"2px","right":"2px","bottom":"2px","height":"3px","background":"#0b0a12"}}, [
                    el("span", {style: css(cat("display: block; height: 100%; width: ", r(v, "xpPct"), "; background: #6fd3ff;"))}, [])
                  ]),
                " "
              ]),
            " ",
            el("div", {style: {"display":"flex","alignItems":"center","gap":"6px","flex":"1","minWidth":"0","height":"40px","boxSizing":"border-box","background":"#17141f","border":"2px solid #3a3047","padding":"0 8px","boxShadow":"3px 3px 0 #000"}}, [
                " ",
                el("svg", {"viewBox": "0 0 8 8", "width": "14", "height": "14", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "0", "y": "2", "width": "8", "height": "5", "fill": "#2c8a45"}, []),
                    el("rect", {"x": "1", "y": "1", "width": "7", "height": "5", "fill": "#5be37a"}, []),
                    el("rect", {"x": "4", "y": "2", "width": "2", "height": "3", "fill": "#2c8a45"}, [])
                  ]),
                " ",
                el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#5be37a"}}, [
                    txt("", r(v, "moneyText"), "")
                  ]),
                " "
              ]),
            " ",
            iff(v, "showGems", (v) => [
                el("button", {"type": "button", "onClick": r(v, "goShop"), "aria-label": "Diamonds, open shop", style: {"display":"flex","alignItems":"center","gap":"6px","height":"40px","boxSizing":"border-box","background":"#17141f","border":"2px solid #3a3047","padding":"0 4px 0 8px","boxShadow":"3px 3px 0 #000","cursor":"pointer","fontFamily":"'VT323', monospace"}}, [
                    " ",
                    el("svg", {"viewBox": "0 0 8 8", "width": "14", "height": "14", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                        el("rect", {"x": "2", "y": "1", "width": "4", "height": "1", "fill": "#bdeeff"}, []),
                        el("rect", {"x": "1", "y": "2", "width": "6", "height": "2", "fill": "#6fd3ff"}, []),
                        el("rect", {"x": "2", "y": "4", "width": "4", "height": "1", "fill": "#3aa0d6"}, []),
                        el("rect", {"x": "3", "y": "5", "width": "2", "height": "1", "fill": "#3aa0d6"}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#6fd3ff"}}, [
                        txt("", r(v, "gemText"), "")
                      ]),
                    " "
                  ])
              ]),
            " ",
            iff(v, "showShards", (v) => [
                el("button", {"type": "button", "onClick": r(v, "goFence"), "aria-label": "Rep shards, open workbench", style: css(cat("display: flex; align-items: center; gap: 5px; height: 40px; box-sizing: border-box; background: #17141f; border: 2px solid ", r(v, "shardBd"), "; padding: 0 6px; box-shadow: 3px 3px 0 #000; cursor: pointer; font-family: 'VT323', monospace;"))}, [
                    " ",
                    el("img", {"src": "art/ui-shard.png", "alt": "", style: {"width":"12px","height":"14px","imageRendering":"pixelated"}}, []),
                    " ",
                    el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#ff8fc4"}}, [
                        txt("", r(v, "shardText"), "")
                      ]),
                    " "
                  ])
              ]),
            " "
          ]),
        " ",
        el("div", {style: {"display":"flex","gap":"8px","padding":"0 12px 8px","flex":"none"}}, [
            " ",
            el("button", {"type": "button", "onClick": r(v, "openTower"), "aria-label": "Choose floor", style: {"flex":"1","minWidth":"0","height":"44px","display":"flex","flexDirection":"column","justifyContent":"center","gap":"6px","padding":"0 10px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000","cursor":"pointer","color":"#f2e9d8","fontFamily":"'VT323', monospace"}}, [
                " ",
                el("span", {style: {"display":"flex","alignItems":"center","gap":"8px","width":"100%"}}, [
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ffb43a","whiteSpace":"nowrap"}}, [
                        txt("FLOOR ", r(v, "floor"), "")
                      ]),
                    " ",
                    el("span", {style: css(cat("width: 8px; height: 8px; flex: none; background: ", r(v, "accent"), ";"))}, []),
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#d6cde3","whiteSpace":"nowrap"}}, [
                        txt("RUN ", r(v, "runText"), "")
                      ]),
                    " ",
                    el("svg", {"viewBox": "0 0 6 4", "width": "12", "height": "8", "shape-rendering": "crispEdges", "aria-hidden": "true", style: {"marginLeft":"auto"}}, [
                        el("rect", {"x": "0", "y": "0", "width": "6", "height": "1", "fill": "#b3aac2"}, []),
                        el("rect", {"x": "1", "y": "1", "width": "4", "height": "1", "fill": "#b3aac2"}, []),
                        el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#b3aac2"}, [])
                      ]),
                    " "
                  ]),
                " ",
                el("span", {style: {"display":"block","width":"100%","height":"6px","background":"#0b0a12","border":"1px solid #000"}}, [
                    el("span", {style: css(cat("display: block; height: 100%; width: ", r(v, "clearPct"), "; background: #ffb43a;"))}, [])
                  ]),
                " "
              ]),
            " ",
            el("button", {"type": "button", "onClick": r(v, "openRoad"), "aria-label": "Boss", style: {"width":"110px","height":"44px","flex":"none","display":"flex","alignItems":"center","gap":"8px","padding":"0 8px","background":"#2a0d10","border":"2px solid #ff4d4d","boxShadow":"3px 3px 0 #000","cursor":"pointer","color":"#ff6b6b","fontFamily":"'VT323', monospace"}}, [
                " ",
                el("img", {"src": "art/ui-vault.png", "alt": "", style: {"width":"26px","height":"26px","imageRendering":"pixelated"}}, []),
                " ",
                el("span", {style: {"display":"flex","flexDirection":"column","alignItems":"flex-start","gap":"4px"}}, [
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px"}}, [
                        "BOSS"
                      ]),
                    " ",
                    el("span", {style: css(cat("font-size: 18px; line-height: 1; color: ", r(v, "bossSubCol"), "; white-space: nowrap;"))}, [
                        txt("", r(v, "bossSub"), "")
                      ]),
                    " "
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        el("div", {style: css(cat("flex: 1; min-height: 0; display: ", r(v, "worldDisplay"), "; flex-direction: column;"))}, [
            " ",
            el("div", {style: {"position":"relative","width":"390px","height":"504px","flex":"none","borderTop":"2px solid #000","borderBottom":"2px solid #000","overflow":"hidden","background":"#000"}}, [
                " ",
                el("canvas", {"ref": r(v, "canvasRef"), "aria-label": "Hustle floor. Hold to hit loot, let go to stop.", style: {"position":"absolute","inset":"0","width":"390px","height":"504px","imageRendering":"pixelated","touchAction":"none","cursor":"pointer","display":"block"}}, []),
                " ",
                iff(v, "bossAlarm", (v) => [
                    " ",
                    el("div", {style: {"position":"absolute","left":"6px","top":"40px","display":"flex","flexDirection":"column","gap":"16px"}}, [
                        " ",
                        each(v, "gads", "g", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "g.fire"), "aria-label": r(v, "g.label"), style: css(cat("position: relative; width: 46px; height: 46px; padding: 0; background: rgba(11,10,18,.88); border: 2px solid ", r(v, "g.border"), "; box-shadow: 2px 2px 0 #000; cursor: pointer; display: flex; align-items: center; justify-content: center; opacity: ", r(v, "g.op"), "; font-family: 'VT323', monospace;"))}, [
                                " ",
                                el("img", {"src": r(v, "g.icon"), "alt": "", style: {"width":"30px","height":"30px","imageRendering":"pixelated"}}, []),
                                " ",
                                el("span", {style: {"position":"absolute","right":"-6px","top":"-8px","padding":"1px 3px","background":"#0b0a12","border":"2px solid #000","fontSize":"16px","lineHeight":"1","color":"#f2e9d8"}}, [
                                    txt("", r(v, "g.ch"), "")
                                  ]),
                                " ",
                                el("span", {style: {"position":"absolute","left":"-2px","right":"-2px","bottom":"-8px","height":"4px","background":"#000"}}, [
                                    el("span", {style: css(cat("display: block; height: 100%; width: ", r(v, "g.pct"), "; background: ", r(v, "g.col"), ";"))}, [])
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
                iff(v, "notBoss", (v) => [
                    " ",
                    el("div", {style: {"position":"absolute","left":"6px","top":"40px","display":"flex","flexDirection":"column","gap":"16px"}}, [
                        " ",
                        each(v, "gads", "g", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "g.fire"), "aria-label": r(v, "g.label"), style: css(cat("position: relative; width: 46px; height: 46px; padding: 0; background: rgba(11,10,18,.88); border: 2px solid ", r(v, "g.border"), "; box-shadow: 2px 2px 0 #000; cursor: pointer; display: flex; align-items: center; justify-content: center; opacity: ", r(v, "g.op"), "; font-family: 'VT323', monospace;"))}, [
                                " ",
                                el("img", {"src": r(v, "g.icon"), "alt": "", style: {"width":"30px","height":"30px","imageRendering":"pixelated"}}, []),
                                " ",
                                el("span", {style: {"position":"absolute","right":"-6px","top":"-8px","padding":"1px 3px","background":"#0b0a12","border":"2px solid #000","fontSize":"16px","lineHeight":"1","color":"#f2e9d8"}}, [
                                    txt("", r(v, "g.ch"), "")
                                  ]),
                                " ",
                                el("span", {style: {"position":"absolute","left":"-2px","right":"-2px","bottom":"-8px","height":"4px","background":"#000"}}, [
                                    el("span", {style: css(cat("display: block; height: 100%; width: ", r(v, "g.pct"), "; background: ", r(v, "g.col"), ";"))}, [])
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"position":"absolute","left":"6px","top":"8px","padding":"3px 6px","background":"rgba(11,10,18,.88)","border":"2px solid #000"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#b3aac2"}}, [
                            "GADGETS"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"position":"absolute","right":"6px","top":"8px","display":"flex","flexDirection":"column","alignItems":"flex-end","gap":"6px","pointerEvents":"none"}}, [
                        " ",
                        iff(v, "golden", (v) => [
                            " ",
                            el("span", {style: {"padding":"4px 6px","background":"#1a1205","border":"2px solid #ffc23d","boxShadow":"2px 2px 0 #000","fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#ffc23d"}}, [
                                "GOLDEN FLOOR ×3"
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"display":"flex","alignItems":"center","gap":"5px","padding":"2px 6px","background":"rgba(11,10,18,.88)","border":"2px solid #ff8a2b","boxShadow":"2px 2px 0 #000"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#ff8a2b"}}, [
                                "HOT TIP"
                              ]),
                            " ",
                            el("img", {"src": r(v, "tipIcon"), "alt": r(v, "tipName"), style: {"width":"20px","height":"18px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                            " ",
                            el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#f2e9d8"}}, [
                                txt("", r(v, "tipText"), "")
                              ]),
                            " "
                          ]),
                        " ",
                        iff(v, "buffOn", (v) => [
                            " ",
                            el("span", {style: {"display":"flex","alignItems":"center","gap":"6px","padding":"3px 6px","background":"rgba(11,10,18,.88)","border":"2px solid #4c8dff","boxShadow":"2px 2px 0 #000"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#9ec0ff"}}, [
                                    "FAKE ID"
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#f2e9d8"}}, [
                                    txt("", r(v, "buffText"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "nextOn", (v) => [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "nextGo"), style: {"position":"absolute","left":"6px","right":"6px","bottom":"6px","display":"flex","alignItems":"center","gap":"8px","minHeight":"36px","padding":"2px 8px","background":"rgba(26,18,5,.94)","border":"2px solid #ffb43a","boxShadow":"2px 2px 0 #000","cursor":"pointer","textAlign":"left","fontFamily":"'VT323', monospace"}}, [
                            " ",
                            el("span", {style: {"flex":"none","fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#ffb43a"}}, [
                                "NEXT"
                              ]),
                            " ",
                            el("span", {style: {"flex":"1","minWidth":"0","fontSize":"19px","lineHeight":"1","color":"#f2e9d8","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                                txt("", r(v, "nextText"), "")
                              ]),
                            " ",
                            el("span", {style: {"flex":"none","fontSize":"20px","lineHeight":"1","color":"#ffb43a"}}, [
                                "›"
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "inChal", (v) => [
                        " ",
                        el("div", {style: {"position":"absolute","left":"6px","right":"6px","bottom":"6px","display":"flex","alignItems":"center","gap":"8px","padding":"4px 4px 4px 8px","background":"rgba(31,20,32,.94)","border":"2px solid #ff5fa8","boxShadow":"2px 2px 0 #000"}}, [
                            " ",
                            el("span", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#ff8fc4","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                                    txt("CHALLENGE · ", r(v, "chalName"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#f2e9d8","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                                    txt("", r(v, "chalGoal"), "")
                                  ]),
                                " "
                              ]),
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "chalLeave"), style: {"minWidth":"60px","minHeight":"36px","background":"#211c2b","border":"2px solid #3a3047","color":"#f2e9d8","fontFamily":"'Press Start 2P', monospace","fontSize":"7px","cursor":"pointer"}}, [
                                "LEAVE"
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "showHint", (v) => [
                        " ",
                        el("div", {style: {"position":"absolute","left":"50%","bottom":"14px","transform":"translateX(-50%)","padding":"4px 10px","background":"rgba(11,10,18,.88)","border":"2px solid #000","whiteSpace":"nowrap","pointerEvents":"none"}}, [
                            " ",
                            el("span", {style: {"fontSize":"20px","lineHeight":"1","color":"#f2e9d8"}}, [
                                "Hold to hit · let go to stop"
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " ",
                iff(v, "isBoss", (v) => [
                    " ",
                    el("div", {style: {"position":"absolute","left":"0","right":"0","top":"10px","display":"flex","justifyContent":"center","pointerEvents":"none"}}, [
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 12px","background":"rgba(11,10,18,.9)","border":"2px solid #ff4d4d","boxShadow":"3px 3px 0 #000"}}, [
                            " ",
                            el("img", {"src": r(v, "bossArt"), "alt": "", style: {"width":"32px","height":"32px","objectFit":"cover","border":"2px solid #000","margin":"-6px 0"}}, []),
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#ff6b6b","whiteSpace":"nowrap"}}, [
                                txt("", r(v, "bossName"), "")
                              ]),
                            " ",
                            el("span", {style: css(cat("font-size: 26px; line-height: 1; color: ", r(v, "bossTimeCol"), ";"))}, [
                                txt("", r(v, "bossTimeText"), "")
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "bossOver", (v) => [
                        " ",
                        el("div", {style: css(cat("position: absolute; left: 28px; right: 28px; top: 150px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 14px; background: #120f1a; border: 3px solid ", r(v, "resultCol"), "; box-shadow: 5px 5px 0 #000; text-align: center;"))}, [
                            " ",
                            el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 12px; line-height: 1.5; color: ", r(v, "resultCol"), ";"))}, [
                                txt("", r(v, "resultTitle"), "")
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"22px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                                txt("", r(v, "resultText"), "")
                              ]),
                            " ",
                            el("div", {style: {"display":"flex","gap":"8px","width":"100%","marginTop":"4px"}}, [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "bossAgain"), style: {"flex":"1","minHeight":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","color":"#f2e9d8","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","cursor":"pointer"}}, [
                                    txt("", r(v, "againLabel"), "")
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "leaveBoss"), style: {"flex":"1","minHeight":"44px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -4px 0 #c47f12, 2px 2px 0 #000","color":"#1a1205","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","cursor":"pointer"}}, [
                                    "BACK TO HUSTLE"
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
                iff(v, "tutOn", (v) => [
                    " ",
                    el("div", {"role": "status", style: {"position":"absolute","left":"60px","right":"10px","bottom":"44px","display":"flex","flexDirection":"column","gap":"6px","padding":"10px 12px","background":"rgba(11,10,18,.94)","border":"3px solid #ffb43a","boxShadow":"4px 4px 0 #000"}}, [
                        " ",
                        el("span", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffb43a"}}, [
                                txt("LOU'S TIP ", r(v, "tutN"), "/5")
                              ]),
                            el("button", {"type": "button", "onClick": r(v, "tutSkip"), style: {"marginLeft":"auto","padding":"0","background":"none","border":"0","cursor":"pointer","fontFamily":"'VT323', monospace","fontSize":"18px","color":"#9b93ab","textDecoration":"underline"}}, [
                                "Skip"
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"21px","lineHeight":"1.05","color":"#f2e9d8","textWrap":"pretty"}}, [
                            txt("", r(v, "tutText"), "")
                          ]),
                        " ",
                        iff(v, "tutBtn", (v) => [
                            el("button", {"type": "button", "onClick": r(v, "tutNext"), style: {"alignSelf":"flex-end","minHeight":"40px","padding":"0 14px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -3px 0 #c47f12, 2px 2px 0 #000","color":"#1a1205","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","cursor":"pointer"}}, [
                                "GOT IT"
                              ])
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " ",
                iff(v, "hasBanner", (v) => [
                    " ",
                    el("div", {style: {"position":"absolute","left":"36px","right":"36px","top":"200px","display":"flex","flexDirection":"column","alignItems":"center","gap":"8px","padding":"14px","background":"#1a1205","border":"3px solid #ffb43a","boxShadow":"4px 4px 0 #000","textAlign":"center","pointerEvents":"none"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"11px","color":"#ffb43a"}}, [
                            txt("", r(v, "bannerTitle"), "")
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                            txt("", r(v, "bannerSub"), "")
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "notBoss", (v) => [
                " ",
                el("div", {style: {"flex":"1","minHeight":"0","overflow":"hidden","display":"flex","flexDirection":"column","gap":"6px","padding":"8px 12px 6px"}}, [
                    " ",
                    el("div", {style: {"flex":"none","display":"flex","justifyContent":"space-between","alignItems":"baseline","gap":"10px"}}, [
                        " ",
                        el("span", {style: {"flex":"none","fontSize":"24px","lineHeight":"1","color":"#5be37a","whiteSpace":"nowrap"}}, [
                            txt("", r(v, "incomeText"), "")
                          ]),
                        " ",
                        el("span", {style: {"minWidth":"0","fontSize":"19px","lineHeight":"1","color":"#b3aac2","textAlign":"right","textWrap":"balance"}}, [
                            txt("", r(v, "leftText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"flex":"1","minHeight":"0","display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gridTemplateRows":"minmax(0, 82px)","gap":"8px"}}, [
                        " ",
                        each(v, "ups", "u", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "u.buy"), style: css(cat("height: 100%; min-height: 0; min-width: 0; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 1px; padding: 2px 6px; text-align: left; font-family: 'VT323', monospace; cursor: pointer; background: ", r(v, "u.bg"), "; color: ", r(v, "u.fg"), "; border: 2px solid ", r(v, "u.bd"), "; box-shadow: ", r(v, "u.sh"), ";"))}, [
                                " ",
                                el("span", {style: {"display":"flex","alignItems":"center","gap":"4px","flexShrink":"0","lineHeight":"1","maxWidth":"100%"}}, [
                                    " ",
                                    el("img", {"src": r(v, "u.icon"), "alt": "", style: {"width":"16px","height":"16px","flex":"none","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"6.5px","lineHeight":"1.4","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"clip"}}, [
                                        txt("", r(v, "u.name"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("span", {style: {"flexShrink":"0","fontSize":"18px","lineHeight":"1","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis","maxWidth":"100%"}}, [
                                    txt("Lv ", r(v, "u.lv"), " · ", r(v, "u.effect"), "")
                                  ]),
                                " ",
                                el("span", {style: {"flexShrink":"0","fontSize":"21px","lineHeight":"1"}}, [
                                    txt("", r(v, "u.cost"), "")
                                  ]),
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
            iff(v, "isBoss", (v) => [
                " ",
                el("div", {style: {"flex":"1","minHeight":"0","overflow":"hidden","display":"flex","flexDirection":"column","gap":"6px","padding":"8px 12px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ff6b6b"}}, [
                            txt("HEIST LV ", r(v, "bossLv"), " · ", r(v, "bossPhase"), "")
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                            txt("", r(v, "bossHpText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"height":"16px","background":"#0b0a12","border":"2px solid #000","boxShadow":"2px 2px 0 #000"}}, [
                        el("div", {style: css(cat("height: 100%; width: ", r(v, "bossPct"), "; background: #ff4d4d; box-shadow: inset 0 -4px 0 #a32a2a;"))}, [])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                        txt("", r(v, "bossHint"), "")
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "leaveBoss"), style: {"marginTop":"auto","flex":"none","minHeight":"40px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","color":"#f2e9d8","fontFamily":"'Press Start 2P', monospace","fontSize":"9px","cursor":"pointer"}}, [
                        "RETREAT"
                      ]),
                    " "
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        el("div", {"ref": r(v, "pageRef"), style: css(cat("flex: 1; min-height: 0; overflow-y: auto; display: ", r(v, "pageDisplay"), "; border-top: 2px solid #000;"))}, [
            " ",
            iff(v, "isTower", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","paddingBottom":"16px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"10px 12px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goHustle"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            " ",
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ffb43a"}}, [
                            "FLOORS"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"20px","color":"#b3aac2"}}, [
                            txt("Best floor ", r(v, "maxFloor"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"margin":"0 12px","padding":"12px 10px 10px","background":"#120f1a","border":"2px solid #000","borderBottom":"0","display":"flex","flexDirection":"column","alignItems":"center","gap":"4px"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ff8fc4","textShadow":"0 0 6px #ff5fa8, 0 0 1px #ff5fa8"}}, [
                            "HUSTLE HEIGHTS"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","color":"#b3aac2"}}, [
                            "Higher floors, richer loot. Bosses open new districts."
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"margin":"0 12px","padding":"2px 10px 8px","border":"2px solid #000","backgroundColor":"#4a2428","backgroundImage":"linear-gradient(#36181c 1px, transparent 1px), linear-gradient(90deg, #36181c 1px, transparent 1px)","backgroundSize":"12px 6px"}}, [
                        " ",
                        each(v, "towerRows", "r", (v) => [
                            " ",
                            iff(v, "r.hdr", (v) => [
                                " ",
                                el("div", {style: {"display":"flex","alignItems":"center","gap":"8px","marginTop":"8px","padding":"6px 8px","background":"rgba(11,10,18,.92)","border":"2px solid #000"}}, [
                                    " ",
                                    el("span", {style: css(cat("width: 12px; height: 12px; flex: none; background: ", r(v, "r.sw"), "; border: 2px solid ", r(v, "r.acc"), ";"))}, []),
                                    " ",
                                    el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "r.acc"), ";"))}, [
                                        txt("", r(v, "r.name"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"marginLeft":"auto","fontSize":"18px","color":"#d6cde3"}}, [
                                        txt("", r(v, "r.range"), "")
                                      ]),
                                    " "
                                  ]),
                                " "
                              ]),
                            " ",
                            iff(v, "r.row", (v) => [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "r.go"), style: css(cat("width: 100%; height: 50px; display: flex; align-items: center; gap: 8px; margin-top: 6px; padding: 0 8px; background: ", r(v, "r.bg"), "; border: 2px solid ", r(v, "r.bd"), "; box-shadow: 2px 2px 0 #000; cursor: pointer; color: #f2e9d8; opacity: ", r(v, "r.op"), "; font-family: 'VT323', monospace;"))}, [
                                    " ",
                                    el("span", {style: css(cat("width: 34px; flex: none; font-family: 'Press Start 2P', monospace; font-size: 10px; color: ", r(v, "r.numCol"), "; text-align: left;"))}, [
                                        txt("", r(v, "r.f"), "")
                                      ]),
                                    " ",
                                    el("img", {"src": r(v, "r.i1"), "alt": "", style: {"width":"28px","height":"28px","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("img", {"src": r(v, "r.i2"), "alt": "", style: {"width":"28px","height":"28px","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("span", {style: {"flex":"1","minWidth":"0","fontSize":"18px","color":"#b3aac2","textAlign":"left","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                                        txt("", r(v, "r.names"), "")
                                      ]),
                                    " ",
                                    el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 7px; color: ", r(v, "r.stCol"), "; white-space: nowrap;"))}, [
                                        txt("", r(v, "r.st"), "")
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
                    el("div", {style: {"margin":"0 12px","height":"14px","background":"#2a2533","border":"2px solid #000","borderTop":"0"}}, []),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isFence", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"10px 12px 18px"}}, [
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ffb43a"}}, [
                        "WORKBENCH"
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","gap":"10px","padding":"10px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"width":"60px","height":"60px","flex":"none","background":"#2a1a24","border":"2px solid #000","display":"flex","alignItems":"flex-end","justifyContent":"center","overflow":"hidden"}}, [
                            " ",
                            el("img", {"src": r(v, "louIcon"), "alt": "", style: {"width":"36px","height":"60px","imageRendering":"pixelated","marginBottom":"-6px"}}, []),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#ff8fc4"}}, [
                                "LOU"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#f2e9d8","textWrap":"pretty"}}, [
                                "\"Mix your loot. Street gear takes two or three kinds, master work up to four. The higher you climb, the better I build.\""
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"8px","padding":"6px 10px","background":"#2a1d08","border":"2px solid #ffb43a"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#ffb43a","whiteSpace":"nowrap"}}, [
                            txt("FLOOR ", r(v, "floor"), " DROPS")
                          ]),
                        " ",
                        el("img", {"src": r(v, "curA"), "alt": "", style: {"width":"24px","height":"24px","imageRendering":"pixelated"}}, []),
                        " ",
                        el("img", {"src": r(v, "curB"), "alt": "", style: {"width":"24px","height":"24px","imageRendering":"pixelated"}}, []),
                        " ",
                        el("span", {style: {"flex":"1","minWidth":"0","fontSize":"19px","color":"#f2e9d8","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                            txt("", r(v, "curText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#b3aac2"}}, [
                            "YOUR LOOT"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","color":"#9b93ab"}}, [
                            "Tap to sell"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(4, minmax(0, 1fr))","gap":"6px"}}, [
                        " ",
                        each(v, "lootGrid", "l", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "l.go"), "aria-label": r(v, "l.n"), style: css(cat("display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 2px 4px; background: ", r(v, "l.bg"), "; border: 2px solid ", r(v, "l.bd"), "; cursor: pointer; font-family: 'VT323', monospace;"))}, [
                                " ",
                                el("img", {"src": r(v, "l.icon"), "alt": r(v, "l.n"), style: css(cat("width: 36px; height: 32px; object-fit: contain; image-rendering: pixelated; opacity: ", r(v, "l.op"), ";"))}, []),
                                " ",
                                el("span", {style: css(cat("font-size: 19px; line-height: 1; color: ", r(v, "l.cc"), ";"))}, [
                                    txt("", r(v, "l.count"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "hasSel", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"10px","background":"#0f1a14","border":"2px solid #2c8a45","boxShadow":"3px 3px 0 #000"}}, [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                                " ",
                                el("img", {"src": r(v, "selIcon"), "alt": "", style: {"width":"40px","height":"36px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                " ",
                                el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                        txt("LOU BUYS ", r(v, "selName"), "")
                                      ]),
                                    el("span", {style: {"fontSize":"19px","lineHeight":"1","color":"#b3aac2"}}, [
                                        txt("You have ", r(v, "selHave"), " · ", r(v, "selPrice"), " each")
                                      ])
                                  ]),
                                " "
                              ]),
                            " ",
                            el("span", {style: css(cat("font-size: 18px; line-height: 1.05; color: ", r(v, "selNoteCol"), ";"))}, [
                                txt("", r(v, "selNote"), "")
                              ]),
                            " ",
                            el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"6px"}}, [
                                " ",
                                each(v, "sellBtns", "b", (v) => [
                                    " ",
                                    el("button", {"type": "button", "onClick": r(v, "b.go"), style: css(cat("min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; background: ", r(v, "b.bg"), "; border: 2px solid #000; color: ", r(v, "b.fg"), "; cursor: pointer; font-family: 'VT323', monospace;"))}, [
                                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px"}}, [
                                            txt("", r(v, "b.n"), "")
                                          ]),
                                        el("span", {style: {"fontSize":"19px","lineHeight":"1"}}, [
                                            txt("", r(v, "b.v"), "")
                                          ])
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
                    el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline","marginTop":"4px"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#b3aac2"}}, [
                            "CRAFT"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","color":"#9b93ab"}}, [
                            "Each level needs rarer loot"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"10px","background":"#1f1420","border":"2px solid #ff5fa8","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"width":"52px","height":"52px","flex":"none","display":"flex","alignItems":"center","justifyContent":"center","background":"#2a1622","border":"2px solid #000"}}, [
                            el("img", {"src": r(v, "crystalIcon"), "alt": "", style: {"width":"36px","height":"36px","imageRendering":"pixelated"}}, [])
                          ]),
                        " ",
                        el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"4px"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ff8fc4"}}, [
                                "REP CRYSTAL"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#d6cde3"}}, [
                                txt("10 shards + ", r(v, "cryLootN"), " ", r(v, "cryLootName"), " · spend in the Hustle Tree")
                              ]),
                            " ",
                            el("div", {style: {"height":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                                el("div", {style: css(cat("height: 100%; width: ", r(v, "shardPct"), "; background: #ff5fa8;"))}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "craftCrystal"), style: css(cat("min-width: 72px; min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; background: ", r(v, "cryBg"), "; border: 2px solid #000; color: ", r(v, "cryFg"), "; cursor: pointer; font-family: 'VT323', monospace;"))}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px"}}, [
                                "CRAFT"
                              ]),
                            el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                                txt("", r(v, "shardText"), "")
                              ])
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px"}}, [
                        " ",
                        each(v, "benchTiers", "T", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px"}}, [
                                " ",
                                el("div", {style: {"display":"flex","alignItems":"baseline","gap":"8px","padding":"6px 2px 0"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#ffb43a"}}, [
                                        txt("", r(v, "T.name"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"marginLeft":"auto","fontSize":"17px","color":"#9b93ab"}}, [
                                        txt("", r(v, "T.info"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"17px","lineHeight":"1","color":"#9b93ab"}}, [
                                    txt("", r(v, "T.sub"), "")
                                  ]),
                                " ",
                                each(v, "T.rows", "r", (v) => [
                                    " ",
                                    el("div", {style: css(cat("display: flex; flex-direction: column; gap: 6px; padding: 8px; background: #17141f; border: 2px solid #3a3047; box-shadow: 2px 2px 0 #000; opacity: ", r(v, "r.op"), ";"))}, [
                                        " ",
                                        el("div", {style: {"display":"flex","alignItems":"baseline","gap":"8px"}}, [
                                            " ",
                                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                                txt("", r(v, "r.n"), "")
                                              ]),
                                            " ",
                                            el("span", {style: {"fontSize":"18px","color":"#d6cde3"}}, [
                                                txt("", r(v, "r.lv"), "")
                                              ]),
                                            " ",
                                            el("span", {style: {"marginLeft":"auto","fontSize":"17px","color":"#9b93ab"}}, [
                                                txt("", r(v, "r.next"), "")
                                              ]),
                                            " "
                                          ]),
                                        " ",
                                        el("span", {style: {"fontSize":"19px","lineHeight":"1","color":"#ffd36a"}}, [
                                            txt("", r(v, "r.now"), "")
                                          ]),
                                        " ",
                                        el("div", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                                            " ",
                                            el("div", {style: {"flex":"1","minWidth":"0","display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"4px"}}, [
                                                " ",
                                                each(v, "r.mats", "m", (v) => [
                                                    " ",
                                                    el("span", {"title": r(v, "m.label"), style: {"minWidth":"0","display":"flex","alignItems":"center","gap":"4px","padding":"2px 6px","background":"#0f0d15","border":"2px solid #211c2b"}}, [
                                                        " ",
                                                        el("img", {"src": r(v, "m.icon"), "alt": r(v, "m.label"), style: css(cat("width: 24px; height: 22px; object-fit: contain; image-rendering: pixelated; opacity: ", r(v, "m.op"), ";"))}, []),
                                                        " ",
                                                        el("span", {style: css(cat("font-size: 19px; line-height: 1; color: ", r(v, "m.col"), "; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"))}, [
                                                            txt("", r(v, "m.txt"), "")
                                                          ]),
                                                        " "
                                                      ]),
                                                    " "
                                                  ]),
                                                " "
                                              ]),
                                            " ",
                                            el("button", {"type": "button", "onClick": r(v, "r.go"), style: css(cat("flex: none; min-width: 72px; min-height: 44px; font-family: 'Press Start 2P', monospace; font-size: 8px; cursor: pointer; background: ", r(v, "r.bg"), "; color: ", r(v, "r.fg"), "; border: 2px solid ", r(v, "r.bd"), "; box-shadow: 2px 2px 0 #000;"))}, [
                                                txt("", r(v, "r.btn"), "")
                                              ]),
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
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isCrew", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"10px 12px 16px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ffb43a"}}, [
                            "CREW"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"20px","color":"#b3aac2"}}, [
                            txt("", r(v, "crewShift"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"10px","background":"#150f22","border":"2px solid #6b3fa0","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                            " ",
                            el("img", {"src": r(v, "favIcon"), "alt": "", style: {"width":"30px","height":"30px","imageRendering":"pixelated"}}, []),
                            " ",
                            el("span", {style: {"display":"flex","flexDirection":"column","gap":"2px"}}, [
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#c99bff"}}, [
                                    "FAVORS"
                                  ]),
                                el("span", {style: {"fontSize":"30px","lineHeight":"1","color":"#f2e9d8"}}, [
                                    txt("", r(v, "favors"), "")
                                  ])
                              ]),
                            " ",
                            el("span", {style: {"marginLeft":"auto","fontSize":"18px","lineHeight":"1.05","color":"#b3aac2","textAlign":"right","maxWidth":"170px"}}, [
                                "Crew upgrades are paid in favors. Lou sells them for cash."
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"8px"}}, [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "buyFav1"), style: css(cat("min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; background: ", r(v, "fav1Bg"), "; border: 2px solid #000; color: ", r(v, "fav1Fg"), "; cursor: pointer; font-family: 'VT323', monospace;"))}, [
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px"}}, [
                                    "BUY 1"
                                  ]),
                                el("span", {style: {"fontSize":"20px","lineHeight":"1"}}, [
                                    txt("", r(v, "fav1Price"), "")
                                  ])
                              ]),
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "buyFavMax"), style: css(cat("min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; background: ", r(v, "favMBg"), "; border: 2px solid #000; color: ", r(v, "favMFg"), "; cursor: pointer; font-family: 'VT323', monospace;"))}, [
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px"}}, [
                                    txt("BUY ", r(v, "favMaxN"), "")
                                  ]),
                                el("span", {style: {"fontSize":"20px","lineHeight":"1"}}, [
                                    txt("", r(v, "favMaxPrice"), "")
                                  ])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"17px","color":"#9b93ab"}}, [
                            "Each favor costs 12 % more than the last. Price resets when you lay low."
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"padding":"8px 10px","background":"#0f1a14","border":"2px solid #2c8a45"}}, [
                        " ",
                        el("span", {style: {"fontSize":"20px","lineHeight":"1.1","color":"#c8f5d4"}}, [
                            txt("", r(v, "crewOffText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    each(v, "crewRows", "c", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"8px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000"}}, [
                            " ",
                            el("div", {style: {"display":"flex","gap":"10px"}}, [
                                " ",
                                el("div", {style: css(cat("width: 64px; height: 64px; flex: none; background: ", r(v, "c.bg"), "; border: 2px solid #000; display: flex; align-items: flex-end; justify-content: center; overflow: hidden;"))}, [
                                    " ",
                                    el("img", {"src": r(v, "c.icon"), "alt": "", style: {"width":"36px","height":"60px","imageRendering":"pixelated","marginBottom":"-6px"}}, []),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"4px"}}, [
                                    " ",
                                    el("span", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                                        " ",
                                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#f2e9d8"}}, [
                                            txt("", r(v, "c.name"), "")
                                          ]),
                                        " ",
                                        el("span", {style: css(cat("padding: 2px 4px; border: 2px solid ", r(v, "c.col"), "; font-family: 'Press Start 2P', monospace; font-size: 6px; color: #f2e9d8;"))}, [
                                            txt("", r(v, "c.role"), "")
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"19px","lineHeight":"1.05","color":"#b3aac2","textWrap":"pretty"}}, [
                                        txt("", r(v, "c.ab"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#d6cde3"}}, [
                                        txt("Lv ", r(v, "c.lv"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "c.go"), style: css(cat("align-self: center; min-width: 76px; min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; cursor: pointer; font-family: 'VT323', monospace; background: ", r(v, "c.bgB"), "; color: ", r(v, "c.fg"), "; border: 2px solid ", r(v, "c.bd"), ";"))}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px"}}, [
                                        "TRAIN"
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"20px","lineHeight":"1"}}, [
                                        txt("", r(v, "c.cost"), "")
                                      ]),
                                    " "
                                  ]),
                                " "
                              ]),
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "c.toggle"), style: css(cat("display: flex; align-items: center; gap: 8px; padding: 6px 8px; background: #0f0d15; border: 2px solid ", r(v, "c.oCol"), "; cursor: pointer; text-align: left; font-family: 'VT323', monospace; color: #f2e9d8;"))}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"6px","color":"#9b93ab"}}, [
                                    "OUTFIT"
                                  ]),
                                " ",
                                el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 7px; color: ", r(v, "c.oCol"), "; white-space: nowrap;"))}, [
                                    txt("", r(v, "c.oName"), "")
                                  ]),
                                " ",
                                el("span", {style: {"flex":"1","minWidth":"0","fontSize":"18px","lineHeight":"1","color":"#d6cde3","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                                    txt("", r(v, "c.oAb"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#ffb43a"}}, [
                                    txt("", r(v, "c.oBtn"), "")
                                  ]),
                                " "
                              ]),
                            " ",
                            iff(v, "c.picking", (v) => [
                                " ",
                                el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(4, minmax(0, 1fr))","gap":"6px"}}, [
                                    " ",
                                    each(v, "c.opts", "o", (v) => [
                                        " ",
                                        el("button", {"type": "button", "onClick": r(v, "o.go"), "aria-label": r(v, "o.label"), style: css(cat("position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 4px 2px 6px; background: ", r(v, "o.bg"), "; border: 2px solid ", r(v, "o.bd"), "; cursor: pointer; font-family: 'VT323', monospace; color: #f2e9d8; opacity: ", r(v, "o.op"), ";"))}, [
                                            " ",
                                            el("span", {style: {"width":"100%","height":"50px","display":"flex","alignItems":"flex-end","justifyContent":"center","overflow":"hidden"}}, [
                                                el("img", {"src": r(v, "o.icon"), "alt": "", style: {"width":"24px","height":"40px","imageRendering":"pixelated"}}, [])
                                              ]),
                                            " ",
                                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"5px","lineHeight":"1.5","textAlign":"center"}}, [
                                                txt("", r(v, "o.n"), "")
                                              ]),
                                            " ",
                                            el("span", {style: css(cat("font-size: 15px; line-height: 1; color: ", r(v, "o.subCol"), "; text-align: center;"))}, [
                                                txt("", r(v, "o.sub"), "")
                                              ]),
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
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"10px","border":"2px dashed #3a3047"}}, [
                        " ",
                        el("div", {style: {"width":"60px","height":"60px","flex":"none","border":"2px dashed #3a3047","display":"flex","alignItems":"center","justifyContent":"center","fontFamily":"'Press Start 2P', monospace","fontSize":"14px","color":"#6b6178"}}, [
                            "+"
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#9b93ab"}}, [
                                "5TH SLOT"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"19px","color":"#9b93ab"}}, [
                                txt("", r(v, "slotText"), "")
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
            iff(v, "isRoad", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"10px 12px 20px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goHustle"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            " ",
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ff6b6b"}}, [
                            "BOSSES"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"12px","background":"#1c0c10","border":"3px solid #ff4d4d","boxShadow":"4px 4px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","gap":"12px","alignItems":"center"}}, [
                            " ",
                            el("div", {style: {"width":"84px","height":"84px","flex":"none","background":"#2a0d10","border":"2px solid #000","overflow":"hidden"}}, [
                                el("img", {"src": r(v, "bossArt"), "alt": r(v, "bossName"), style: {"width":"100%","height":"100%","objectFit":"cover","display":"block"}}, [])
                              ]),
                            " ",
                            el("div", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"4px"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","lineHeight":"1.4","color":"#ff6b6b"}}, [
                                    txt("", r(v, "bossName"), " · LV ", r(v, "bossLv"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#f2e9d8","textWrap":"pretty"}}, [
                                    txt("", r(v, "roadStatus"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffb43a"}}, [
                            "HEIST PLAN"
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px"}}, [
                            " ",
                            each(v, "reqRows", "r", (v) => [
                                " ",
                                el("div", {style: css(cat("display: flex; flex-direction: column; gap: 4px; padding: 6px 8px; background: #14111c; border: 2px solid ", r(v, "r.bd"), ";"))}, [
                                    " ",
                                    el("div", {style: {"display":"flex","alignItems":"baseline","gap":"8px"}}, [
                                        " ",
                                        el("span", {style: css(cat("flex: 1; min-width: 0; font-size: 19px; line-height: 1.05; color: ", r(v, "r.col"), ";"))}, [
                                            txt("", r(v, "r.t"), "")
                                          ]),
                                        " ",
                                        el("span", {style: {"flex":"none","fontSize":"19px","lineHeight":"1","color":"#f2e9d8"}}, [
                                            txt("", r(v, "r.v"), "")
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("div", {style: {"height":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                                        el("div", {style: css(cat("height: 100%; width: ", r(v, "r.pct"), "; background: ", r(v, "r.bar"), ";"))}, [])
                                      ]),
                                    " ",
                                    iff(v, "r.hasBtn", (v) => [
                                        " ",
                                        el("button", {"type": "button", "onClick": r(v, "r.go"), style: {"alignSelf":"flex-start","minHeight":"36px","padding":"0 10px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -3px 0 #c47f12, 2px 2px 0 #000","color":"#1a1205","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","cursor":"pointer"}}, [
                                            txt("", r(v, "r.btn"), "")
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
                        iff(v, "canSkip", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","justifyContent":"space-between","fontSize":"18px","color":"#d6cde3"}}, [
                                el("span", {}, [
                                    "Crew lies low"
                                  ]),
                                el("span", {style: {"color":"#ff6b6b"}}, [
                                    txt("", r(v, "cdText"), "")
                                  ])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"17px","lineHeight":"1.1","color":"#9b93ab"}}, [
                            txt("", r(v, "intelNote"), "")
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","gap":"8px"}}, [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "fightBoss"), style: css(cat("flex: 1; min-height: 50px; border: 2px solid #000; font-family: 'Press Start 2P', monospace; font-size: 10px; cursor: pointer; background: ", r(v, "fightBg"), "; color: ", r(v, "fightFg"), "; box-shadow: 2px 2px 0 #000;"))}, [
                                txt("", r(v, "fightLabel"), "")
                              ]),
                            " ",
                            iff(v, "canSkip", (v) => [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "skipWait"), style: {"flex":"1","minHeight":"50px","border":"2px solid #000","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","cursor":"pointer","background":"#121a24","color":"#bdeeff","borderColor":"#6fd3ff","lineHeight":"1.6"}}, [
                                    "SKIP WAIT",
                                    el("br", {}, []),
                                    txt("", r(v, "skipCost"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#b3aac2"}}, [
                            txt("After a heist the crew lies low for ", r(v, "winCd"), " (never more than 1 hour), after a failed one for 5 min. Every minute you play brings the next heist closer.")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"12px","background":"#121a24","border":"2px solid #2a4a6a","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#6fd3ff"}}, [
                                txt("HUSTLER LEVEL ", r(v, "lvl"), "")
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"19px","color":"#d6cde3"}}, [
                                txt("", r(v, "xpText"), "")
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"height":"10px","background":"#0b0a12","border":"2px solid #000"}}, [
                            el("div", {style: css(cat("height: 100%; width: ", r(v, "xpPct"), "; background: #6fd3ff;"))}, [])
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#b3aac2"}}, [
                            "XP from every break. Each level: +2% cash. Lv 15 unlocks the Heat Meter, Lv 20 Stickers, Lv 30 a 2nd outfit slot."
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#b3aac2","marginTop":"4px"}}, [
                        "BOSS ROAD · WHAT EACH WIN UNLOCKS"
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column"}}, [
                        " ",
                        each(v, "roadRows", "r", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"stretch","gap":"10px"}}, [
                                " ",
                                el("div", {style: {"width":"36px","flex":"none","display":"flex","flexDirection":"column","alignItems":"center"}}, [
                                    " ",
                                    el("span", {style: css(cat("width: 4px; height: 8px; background: ", r(v, "r.lineCol"), ";"))}, []),
                                    " ",
                                    el("span", {style: css(cat("width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; background: ", r(v, "r.dotBg"), "; border: 2px solid ", r(v, "r.dotBd"), "; font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "r.dotFg"), ";"))}, [
                                        txt("", r(v, "r.lv"), "")
                                      ]),
                                    " ",
                                    el("span", {style: css(cat("width: 4px; flex: 1; background: ", r(v, "r.lineCol"), ";"))}, []),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: css(cat("flex: 1; display: flex; align-items: center; gap: 8px; margin: 4px 0; padding: 8px 10px; background: ", r(v, "r.bg"), "; border: 2px solid ", r(v, "r.bd"), "; opacity: ", r(v, "r.op"), ";"))}, [
                                    " ",
                                    el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"3px"}}, [
                                        " ",
                                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                            txt("", r(v, "r.n"), "")
                                          ]),
                                        " ",
                                        el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                            txt("", r(v, "r.d"), "")
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 7px; color: ", r(v, "r.stCol"), ";"))}, [
                                        txt("", r(v, "r.st"), "")
                                      ]),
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
                " "
              ]),
            " ",
            iff(v, "isLayLow", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"10px 12px 20px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            " ",
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#c99bff"}}, [
                            "LAY LOW"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","display":"flex","alignItems":"center","gap":"6px","padding":"4px 8px","background":"#17141f","border":"2px solid #6b3fa0"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#c99bff"}}, [
                                "CRED"
                              ]),
                            el("span", {style: {"fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                                txt("", r(v, "cred"), "")
                              ])
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"14px 12px","background":"#150f22","border":"3px solid #a35cff","boxShadow":"4px 4px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","gap":"12px","alignItems":"center"}}, [
                            " ",
                            el("div", {style: {"width":"64px","height":"64px","flex":"none","display":"flex","alignItems":"center","justifyContent":"center","background":"#0c0a18","border":"2px solid #000"}}, [
                                el("img", {"src": r(v, "moonIcon"), "alt": "", style: {"width":"48px","height":"48px","imageRendering":"pixelated"}}, [])
                              ]),
                            " ",
                            el("span", {style: {"flex":"1","fontSize":"20px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                                "Go quiet for a while and start fresh. Every run gets faster because Street Cred buys permanent perks."
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline","paddingTop":"8px","borderTop":"2px solid #2a2040"}}, [
                            " ",
                            el("span", {style: {"fontSize":"20px","color":"#b3aac2"}}, [
                                "Laying low now earns"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"30px","lineHeight":"1","color":"#c99bff"}}, [
                                txt("+", r(v, "credGain"), " Cred")
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","color":"#b3aac2"}}, [
                            "Best floor and bosses beaten raise the payout."
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"12px","background":"#17141f","border":"2px solid #6b3fa0","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#c99bff"}}, [
                                "PRESTIGE BONUS"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"20px","color":"#b3aac2"}}, [
                                "on cash and damage"
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"baseline","gap":"10px"}}, [
                            " ",
                            el("span", {style: {"fontSize":"44px","lineHeight":"1","color":"#f2e9d8"}}, [
                                txt("", r(v, "presNow"), "")
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#c99bff"}}, [
                                txt("→ ", r(v, "presNext"), " after laying low")
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"position":"relative","height":"14px","background":"#0b0a12","border":"2px solid #000"}}, [
                            " ",
                            el("div", {style: css(cat("position: absolute; left: 0; top: 0; bottom: 0; width: ", r(v, "presNextW"), "; background: #4a2a72;"))}, []),
                            " ",
                            el("div", {style: css(cat("position: absolute; left: 0; top: 0; bottom: 0; width: ", r(v, "presNowW"), "; background: #a35cff;"))}, []),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","fontSize":"19px","color":"#d6cde3"}}, [
                            el("span", {}, [
                                "Run ready to lay low"
                              ]),
                            el("span", {}, [
                                txt("", r(v, "runReady"), "")
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#9b93ab"}}, [
                            "Each Street Cred point adds 1.5 %. The run-ready value tells you when laying low pays off: at 100 % the next run is faster than pushing on."
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"8px"}}, [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px","padding":"10px","background":"#0f1a14","border":"2px solid #2c8a45"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#5be37a"}}, [
                                "YOU KEEP"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8"}}, [
                                "Diamonds",
                                el("br", {}, []),
                                "Outfits",
                                el("br", {}, []),
                                "Stickers",
                                el("br", {}, []),
                                "Shop boosts",
                                el("br", {}, []),
                                "Street Cred", el("br", {}, []), "Bosses beaten"
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px","padding":"10px","background":"#1c0c10","border":"2px solid #a32a2a"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ff6b6b"}}, [
                                "STARTS OVER"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8"}}, [
                                "Floors",
                                el("br", {}, []),
                                "Cash",
                                el("br", {}, []),
                                "Upgrades",
                                el("br", {}, []),
                                "Loot & crafting",
                                el("br", {}, []),
                                "Hustler level"
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#c99bff","marginTop":"4px"}}, [
                        "CRED PERKS · PERMANENT"
                      ]),
                    " ",
                    each(v, "perkRows", "p", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                            " ",
                            el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"3px"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                    txt("", r(v, "p.n"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                    txt("", r(v, "p.d"), "")
                                  ]),
                                " "
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"18px","color":"#d6cde3"}}, [
                                txt("", r(v, "p.lv"), "/", r(v, "p.max"), "")
                              ]),
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "p.buy"), "aria-label": cat("Buy ", r(v, "p.n")), style: css(cat("min-width: 64px; min-height: 44px; padding: 6px 4px; text-align: center; background: ", r(v, "p.bg"), "; border: 2px solid ", r(v, "p.bd"), "; font-family: 'VT323', monospace; font-size: 19px; color: ", r(v, "p.fg"), "; cursor: pointer;"))}, [
                                txt("", r(v, "p.label"), "")
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","marginTop":"4px"}}, [
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","fontSize":"19px","color":"#d6cde3"}}, [
                            el("span", {}, [
                                "Bosses beaten"
                              ]),
                            el("span", {}, [
                                txt("", r(v, "beaten"), " / 8")
                              ])
                          ]),
                        " ",
                        el("div", {style: {"height":"10px","background":"#0b0a12","border":"2px solid #000"}}, [
                            el("div", {style: css(cat("height: 100%; width: ", r(v, "layPct"), "; background: #a35cff;"))}, [])
                          ]),
                        " "
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "layGo"), style: css(cat("min-height: 50px; border: 2px solid #000; font-family: 'Press Start 2P', monospace; font-size: 10px; cursor: ", r(v, "layCur"), "; background: ", r(v, "layBg"), "; color: ", r(v, "layFg"), "; border-color: ", r(v, "layBd"), "; box-shadow: ", r(v, "layShadow")))}, [
                        txt("", r(v, "layBtn"), "")
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isRanks", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"10px 12px 20px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            " ",
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#6fd3ff"}}, [
                            "LEADERBOARD"
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "lbOff", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"14px 12px","background":"#121a24","border":"2px solid #2a6a90","boxShadow":"3px 3px 0 #000"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","lineHeight":"1.5","color":"#6fd3ff"}}, [
                                "JOIN THE LEADERBOARD?"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"20px","lineHeight":"1.1","color":"#f2e9d8"}}, [
                                "Off until you switch it on. If you join, we show a nickname, your best floor, prestige % and completion. Nothing else. Leave any time and your entry is deleted."
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#b3aac2"}}, [
                                txt("", r(v, "lbAgeNote"), "")
                              ]),
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "lbJoin"), style: css(cat("min-height: 50px; background: ", r(v, "lbJoinBg"), "; border: 2px solid #000; box-shadow: 2px 2px 0 #000; color: ", r(v, "lbJoinFg"), "; font-family: 'Press Start 2P', monospace; font-size: 9px; cursor: pointer;"))}, [
                                txt("", r(v, "lbJoinLabel"), "")
                              ]),
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "goPrivacy"), style: {"alignSelf":"center","padding":"0","background":"none","border":"0","cursor":"pointer","fontFamily":"'VT323', monospace","fontSize":"19px","color":"#ffb43a","textDecoration":"underline"}}, [
                                "What we store"
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "lbOn", (v) => [
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"4px"}}, [
                            " ",
                            each(v, "rkTabs", "k", (v) => [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "k.go"), style: css(cat("min-height: 40px; background: ", r(v, "k.bg"), "; border: 2px solid ", r(v, "k.bd"), "; color: ", r(v, "k.fg"), "; font-family: 'Press Start 2P', monospace; font-size: 7px; line-height: 1.5; cursor: pointer;"))}, [
                                    txt("", r(v, "k.n"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"4px"}}, [
                            " ",
                            each(v, "rkScopes", "k", (v) => [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "k.go"), style: css(cat("min-height: 32px; background: none; border: 0; border-bottom: 3px solid ", r(v, "k.bd"), "; color: ", r(v, "k.fg"), "; font-family: 'VT323', monospace; font-size: 20px; cursor: pointer;"))}, [
                                    txt("", r(v, "k.n"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#9b93ab"}}, [
                            txt("", r(v, "rkNote"), "")
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px"}}, [
                            " ",
                            each(v, "rkRows", "r", (v) => [
                                " ",
                                el("div", {style: css(cat("display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 4px 10px 4px 6px; background: ", r(v, "r.bg"), "; border: 2px solid ", r(v, "r.bd"), ";"))}, [
                                    " ",
                                    el("span", {style: css(cat("width: 34px; font-family: 'Press Start 2P', monospace; font-size: ", r(v, "r.rs"), "; color: ", r(v, "r.rc"), "; text-align: center;"))}, [
                                        txt("", r(v, "r.rank"), "")
                                      ]),
                                    " ",
                                    el("div", {style: {"width":"36px","height":"40px","flex":"none","display":"flex","alignItems":"flex-end","justifyContent":"center","background":"#0b0a12","border":"2px solid #000","overflow":"hidden"}}, [
                                        el("img", {"src": r(v, "r.icon"), "alt": "", style: {"width":"24px","height":"40px","imageRendering":"pixelated","marginBottom":"-4px"}}, [])
                                      ]),
                                    " ",
                                    el("span", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                        " ",
                                        el("span", {style: {"fontSize":"21px","lineHeight":"1","color":"#f2e9d8","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}, [
                                            txt("", r(v, "r.name"), "")
                                          ]),
                                        " ",
                                        el("span", {style: {"fontSize":"17px","lineHeight":"1","color":"#9b93ab"}}, [
                                            txt("", r(v, "r.sub"), "")
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("span", {style: css(cat("font-size: 24px; line-height: 1; color: ", r(v, "r.vc"), ";"))}, [
                                        txt("", r(v, "r.v"), "")
                                      ]),
                                    " "
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","minHeight":"52px","padding":"4px 10px 4px 6px","background":"#2a1d08","border":"3px solid #ffb43a","boxShadow":"3px 3px 0 #000"}}, [
                            " ",
                            el("span", {style: {"width":"52px","fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffb43a","textAlign":"center"}}, [
                                txt("", r(v, "meRank"), "")
                              ]),
                            " ",
                            el("div", {style: {"width":"36px","height":"40px","flex":"none","display":"flex","alignItems":"flex-end","justifyContent":"center","background":"#0b0a12","border":"2px solid #000","overflow":"hidden"}}, [
                                el("img", {"src": r(v, "meIcon"), "alt": "", style: {"width":"24px","height":"40px","imageRendering":"pixelated","marginBottom":"-4px"}}, [])
                              ]),
                            " ",
                            el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                el("span", {style: {"fontSize":"21px","lineHeight":"1","color":"#ffb43a"}}, [
                                    "You"
                                  ]),
                                el("span", {style: {"fontSize":"17px","lineHeight":"1","color":"#d6cde3"}}, [
                                    txt("", r(v, "meSub"), "")
                                  ])
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#ffb43a"}}, [
                                txt("", r(v, "meV"), "")
                              ]),
                            " "
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "lbLeave"), style: {"alignSelf":"center","padding":"4px 0","background":"none","border":"0","cursor":"pointer","fontFamily":"'VT323', monospace","fontSize":"19px","color":"#ff8f8f","textDecoration":"underline"}}, [
                            "Leave leaderboard and delete my entry"
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#9b93ab"}}, [
                        "Rankings cannot be bought: shop perks are marked with a small star next to the name."
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isProgress", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"10px 12px 20px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            " ",
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ffd36a"}}, [
                            "PROGRESS"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"20px","color":"#b3aac2"}}, [
                            txt("", r(v, "compText"), " done")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(4, minmax(0, 1fr))","gap":"4px"}}, [
                        " ",
                        each(v, "pTabs", "k", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "k.go"), style: css(cat("position: relative; min-height: 40px; padding: 0 2px; background: ", r(v, "k.bg"), "; border: 2px solid ", r(v, "k.bd"), "; color: ", r(v, "k.fg"), "; font-family: 'Press Start 2P', monospace; font-size: 6px; line-height: 1.5; cursor: pointer;"))}, [
                                txt("", r(v, "k.n"), ""),
                                iff(v, "k.dot", (v) => [
                                    el("span", {style: {"position":"absolute","top":"-5px","right":"-5px","minWidth":"16px","height":"16px","display":"flex","alignItems":"center","justifyContent":"center","background":"#ffd36a","border":"2px solid #000","fontFamily":"'VT323', monospace","fontSize":"15px","color":"#0b0a12"}}, [
                                        txt("", r(v, "k.dotN"), "")
                                      ])
                                  ])
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "pt0", (v) => [
                        " ",
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#9b93ab"}}, [
                            "Every boss you beat leaves something behind. Claim it here, nothing expires."
                          ]),
                        " ",
                        each(v, "rewRows", "r", (v) => [
                            " ",
                            el("div", {style: css(cat("display: flex; align-items: center; gap: 10px; min-height: 50px; padding: 4px 8px; background: ", r(v, "r.bg"), "; border: 2px solid ", r(v, "r.bd"), "; opacity: ", r(v, "r.op"), ";"))}, [
                                " ",
                                el("span", {style: css(cat("position: relative; width: 44px; height: 44px; flex: none; background: #0b0a12; border: 2px solid ", r(v, "r.bd"), "; overflow: hidden;"))}, [
                                    el("img", {"src": r(v, "r.art"), "alt": "", style: css(cat("width: 100%; height: 100%; object-fit: cover; display: block; filter: ", r(v, "r.flt"), ";"))}, []),
                                    el("span", {style: css(cat("position: absolute; right: 0; bottom: 0; padding: 1px 3px; background: #0b0a12; font-family: 'Press Start 2P', monospace; font-size: 6px; color: ", r(v, "r.lc"), ";"))}, [
                                        txt("", r(v, "r.lv"), "")
                                      ])
                                  ]),
                                " ",
                                el("span", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#d6cde3"}}, [
                                        txt("", r(v, "r.boss"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"19px","lineHeight":"1","color":"#f2e9d8"}}, [
                                        txt("", r(v, "r.txt"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "r.go"), style: css(cat("min-width: 70px; min-height: 36px; background: ", r(v, "r.btnBg"), "; border: 2px solid #000; color: ", r(v, "r.btnFg"), "; font-family: 'Press Start 2P', monospace; font-size: 7px; cursor: pointer;"))}, [
                                    txt("", r(v, "r.btn"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "pt1", (v) => [
                        " ",
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#9b93ab"}}, [
                            "Everything you have opened so far, and what comes next."
                          ]),
                        " ",
                        each(v, "roadRows", "r", (v) => [
                            " ",
                            el("div", {style: css(cat("display: flex; align-items: center; gap: 10px; padding: 6px 8px; background: ", r(v, "r.bg"), "; border: 2px solid ", r(v, "r.bd"), "; opacity: ", r(v, "r.op"), ";"))}, [
                                " ",
                                el("span", {style: css(cat("width: 30px; height: 30px; flex: none; display: flex; align-items: center; justify-content: center; background: ", r(v, "r.dotBg"), "; border: 2px solid ", r(v, "r.dotBd"), "; font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "r.dotFg"), ";"))}, [
                                    txt("", r(v, "r.lv"), "")
                                  ]),
                                " ",
                                el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#f2e9d8"}}, [
                                        txt("", r(v, "r.n"), "")
                                      ]),
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                        txt("", r(v, "r.d"), "")
                                      ])
                                  ]),
                                " ",
                                el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 7px; color: ", r(v, "r.stCol"), ";"))}, [
                                    txt("", r(v, "r.st"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "pt2", (v) => [
                        " ",
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#9b93ab"}}, [
                            "Hard jobs with a twist. They run on a separate save, your real run waits. Rewards last forever."
                          ]),
                        " ",
                        each(v, "chalRows", "c", (v) => [
                            " ",
                            el("div", {style: css(cat("display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; background: ", r(v, "c.bg"), "; border: 2px solid ", r(v, "c.bd"), "; opacity: ", r(v, "c.op"), ";"))}, [
                                " ",
                                el("div", {style: {"display":"flex","alignItems":"baseline","gap":"8px"}}, [
                                    el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "c.nc"), ";"))}, [
                                        txt("", r(v, "c.n"), "")
                                      ]),
                                    el("span", {style: css(cat("margin-left: auto; font-family: 'Press Start 2P', monospace; font-size: 7px; color: ", r(v, "c.sc"), ";"))}, [
                                        txt("", r(v, "c.st"), "")
                                      ])
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#f2e9d8"}}, [
                                    txt("", r(v, "c.r"), "")
                                  ]),
                                " ",
                                el("div", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                                    " ",
                                    el("span", {style: {"flex":"1","fontSize":"18px","lineHeight":"1.05","color":"#5be37a"}}, [
                                        txt("", r(v, "c.w"), "")
                                      ]),
                                    " ",
                                    iff(v, "c.canStart", (v) => [
                                        el("button", {"type": "button", "onClick": r(v, "c.go"), style: {"minWidth":"70px","minHeight":"36px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -3px 0 #c47f12","color":"#1a1205","fontFamily":"'Press Start 2P', monospace","fontSize":"7px","cursor":"pointer"}}, [
                                            txt("", r(v, "c.btn"), "")
                                          ])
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
                    iff(v, "pt3", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                            " ",
                            el("span", {style: {"flex":"1","fontSize":"19px","lineHeight":"1.05","color":"#b3aac2"}}, [
                                txt("Nodes cost Rep Crystals per level. After your first 3 levels, every level you learn makes all nodes 2 % pricier. ", r(v, "treeLvText"), " levels · ", r(v, "treeRise"), ".")
                              ]),
                            " ",
                            el("span", {style: {"display":"flex","flexDirection":"column","alignItems":"flex-end","gap":"2px"}}, [
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"6px","color":"#9b93ab"}}, [
                                    "CRYSTALS"
                                  ]),
                                el("span", {style: {"fontSize":"30px","lineHeight":"1","color":"#ffd36a"}}, [
                                    txt("", r(v, "treePts"), "")
                                  ])
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"6px"}}, [
                            " ",
                            each(v, "treeHead", "h", (v) => [
                                el("span", {style: css(cat("padding: 6px 0; text-align: center; border-bottom: 3px solid ", r(v, "h.col"), "; font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "h.col"), ";"))}, [
                                    txt("", r(v, "h.n"), "")
                                  ])
                              ]),
                            " ",
                            each(v, "treeCells", "n", (v) => [
                                " ",
                                el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center"}}, [
                                    " ",
                                    el("span", {style: css(cat("width: 4px; height: 10px; background: ", r(v, "n.line"), ";"))}, []),
                                    " ",
                                    el("button", {"type": "button", "onClick": r(v, "n.go"), "aria-label": r(v, "n.label"), style: css(cat("width: 100%; min-height: 86px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 6px 4px; background: ", r(v, "n.bg"), "; border: 2px solid ", r(v, "n.bd"), "; box-shadow: 2px 2px 0 #000; cursor: pointer; font-family: 'VT323', monospace; opacity: ", r(v, "n.op"), ";"))}, [
                                        " ",
                                        el("span", {style: css(cat("width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; background: #0b0a12; border: 2px solid ", r(v, "n.bd"), ";"))}, [
                                            el("img", {"src": r(v, "n.icon"), "alt": "", style: {"width":"36px","height":"36px","objectFit":"contain","imageRendering":"pixelated"}}, [])
                                          ]),
                                        " ",
                                        el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 6px; line-height: 1.5; color: ", r(v, "n.nc"), "; text-align: center;"))}, [
                                            txt("", r(v, "n.n"), "")
                                          ]),
                                        " ",
                                        el("span", {style: {"fontSize":"16px","lineHeight":"1","color":"#d6cde3","textAlign":"center"}}, [
                                            txt("", r(v, "n.d"), "")
                                          ]),
                                        " ",
                                        el("span", {style: css(cat("font-size: 17px; line-height: 1; color: ", r(v, "n.sc"), ";"))}, [
                                            txt("", r(v, "n.st"), "")
                                          ]),
                                        " ",
                                        el("span", {style: css(cat("font-size: 16px; line-height: 1; color: ", r(v, "n.sc2"), ";"))}, [
                                            txt("", r(v, "n.st2"), "")
                                          ]),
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
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isFinish", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"10px 12px 20px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#ffd36a"}}, [
                            "THE FINISH LINE"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"14px 12px","background":"#1a1205","border":"3px solid #ffd36a","boxShadow":"4px 4px 0 #000"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffd36a"}}, [
                            "OUR PROMISE"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"22px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "Hustle Heights has a real ending. 120 floors, 36 bosses, 3 cities, all in the game from day one."
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"20px","lineHeight":"1.1","color":"#d6cde3","textWrap":"pretty"}}, [
                            "No update will ever add new floors. Updates only fix bugs and fine-tune balance."
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"12px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#b3aac2"}}, [
                                "YOUR WAY TO THE END"
                              ]),
                            el("span", {style: {"fontSize":"30px","lineHeight":"1","color":"#ffd36a"}}, [
                                txt("", r(v, "finPct"), "")
                              ])
                          ]),
                        " ",
                        el("div", {style: {"height":"14px","background":"#0b0a12","border":"2px solid #000"}}, [
                            el("div", {style: css(cat("height: 100%; width: ", r(v, "finW"), "; background: #ffd36a;"))}, [])
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","fontSize":"19px","color":"#d6cde3"}}, [
                            el("span", {}, [
                                txt("Bosses ", r(v, "bossDone"), " / 36")
                              ])
                          ]),
                        " "
                      ]),
                    " ",
                    each(v, "finCities", "c", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","gap":"10px","alignItems":"center","padding":"8px","background":"#17141f","border":"2px solid #3a3047"}}, [
                            " ",
                            el("div", {style: {"width":"56px","height":"56px","flex":"none","border":"2px solid #000","overflow":"hidden"}}, [
                                el("img", {"src": r(v, "c.img"), "alt": "", style: css(cat("width: 100%; height: 100%; object-fit: cover; display: block; filter: ", r(v, "c.flt"), ";"))}, [])
                              ]),
                            " ",
                            el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"4px"}}, [
                                " ",
                                el("div", {style: {"display":"flex","alignItems":"baseline","gap":"8px"}}, [
                                    el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "c.col"), ";"))}, [
                                        txt("", r(v, "c.n"), "")
                                      ]),
                                    el("span", {style: css(cat("margin-left: auto; font-family: 'Press Start 2P', monospace; font-size: 7px; color: ", r(v, "c.stc"), ";"))}, [
                                        txt("", r(v, "c.st"), "")
                                      ])
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                    txt("", r(v, "c.sub"), "")
                                  ]),
                                " ",
                                el("div", {style: {"height":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                                    el("div", {style: css(cat("height: 100%; width: ", r(v, "c.w"), "; background: ", r(v, "c.col"), ";"))}, [])
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","gap":"10px","alignItems":"center","padding":"10px","background":"#120f1a","border":"2px dashed #6b6178"}}, [
                        " ",
                        el("div", {style: {"width":"64px","height":"64px","flex":"none","border":"2px solid #000","overflow":"hidden","background":"#000"}}, [
                            el("img", {"src": r(v, "kingpinArt"), "alt": "", style: {"width":"100%","height":"100%","objectFit":"cover","display":"block","filter":"brightness(.55) saturate(.6)"}}, [])
                          ]),
                        " ",
                        el("div", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"3px"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffd36a"}}, [
                                "BOSS 36 · THE KINGPIN"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"19px","lineHeight":"1.05","color":"#d6cde3"}}, [
                                "The last vault, at the top of Skyline. Beat him and the story ends: the Kingpin title, a gold frame and the last page of his ledger."
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"12px","background":"#120f1a","border":"2px solid #c99bff","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#c99bff"}}, [
                                "THE KINGPIN'S LEDGER"
                              ]),
                            el("span", {style: {"fontSize":"19px","color":"#b3aac2"}}, [
                                txt("", r(v, "ledgerHave"), " / 36 pages")
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#d6cde3","textWrap":"pretty"}}, [
                            "Every vault you crack holds one torn page. Nobody knows what it says."
                          ]),
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(9, minmax(0, 1fr))","gap":"3px"}}, [
                            " ",
                            each(v, "ledger", "l", (v) => [
                                " ",
                                el("span", {style: css(cat("display: flex; align-items: center; justify-content: center; height: 30px; background: ", r(v, "l.bg"), "; border: 2px solid #000; font-family: 'Press Start 2P', monospace; font-size: 11px; color: ", r(v, "l.col"), ";"))}, [
                                    txt("", r(v, "l.c"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        iff(v, "ledgerDone", (v) => [
                            " ",
                            el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#ffd36a","textWrap":"pretty"}}, [
                                "Lou: “Every ledger starts with the name of the first guy you robbed. Read it, then tell me the last word.”"
                              ]),
                            " ",
                            iff(v, "ringOpen", (v) => [
                                " ",
                                el("div", {style: {"display":"flex","gap":"6px"}}, [
                                    " ",
                                    el("input", {"type": "text", "value": r(v, "ledgerIn"), "onChange": r(v, "ledgerType"), "placeholder": "Tell Lou the last word", "aria-label": "Tell Lou the last word", style: {"flex":"1","minWidth":"0","height":"44px","boxSizing":"border-box","padding":"0 10px","background":"#0b0a12","border":"2px solid #3a3047","color":"#f2e9d8","fontFamily":"'VT323', monospace","fontSize":"22px","textTransform":"uppercase"}}, []),
                                    " ",
                                    el("button", {"type": "button", "onClick": r(v, "ledgerTry"), style: {"flex":"none","minWidth":"80px","minHeight":"44px","background":"#c99bff","border":"2px solid #000","boxShadow":"2px 2px 0 #000","color":"#0b0a12","fontFamily":"'Press Start 2P', monospace","fontSize":"9px","cursor":"pointer"}}, [
                                        "TELL LOU"
                                      ]),
                                    " "
                                  ]),
                                " "
                              ]),
                            " ",
                            iff(v, "ringOwned", (v) => [
                                " ",
                                el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px","padding":"10px","background":"#1a1205","border":"2px solid #ffd36a"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","lineHeight":"1.5","color":"#ffd36a"}}, [
                                        "THE KINGPIN'S RING"
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                                        "“The Harbor has a new king.” Lou slides you a gold ring and a card with a code. The code unlocks your ring in the next game."
                                      ]),
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#ffd36a","letterSpacing":"2px"}}, [
                                        txt("", r(v, "ringCode"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffd36a"}}, [
                                        "HALL OF KINGS"
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#d6cde3","textWrap":"pretty"}}, [
                                        "Everyone who cracks the ledger gets a spot. No limit, no draw. Your player name appears on the website and in the credits of the next game."
                                      ]),
                                    " ",
                                    el("button", {"type": "button", "onClick": r(v, "hallToggle"), "role": "switch", "aria-checked": r(v, "hallOn"), style: css(cat("display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 4px 8px; background: #0b0a12; border: 2px solid ", r(v, "hallBd"), "; cursor: pointer; text-align: left; font-family: 'VT323', monospace;"))}, [
                                        " ",
                                        el("span", {style: css(cat("flex: none; width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; background: ", r(v, "hallBox"), "; border: 2px solid #000; color: #0b0a12; font-size: 20px; line-height: 1;"))}, [
                                            txt("", r(v, "hallTick"), "")
                                          ]),
                                        " ",
                                        el("span", {style: {"flex":"1","minWidth":"0","fontSize":"19px","lineHeight":"1.05","color":"#f2e9d8"}}, [
                                            txt("Show my player name “", r(v, "hallName"), "”")
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"16px","lineHeight":"1.1","color":"#9b93ab","textWrap":"pretty"}}, [
                                        "Only your player name, never your real name or email. Turn it off any time and it is removed within 30 days. Not a prize draw: everyone gets the same."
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
                    el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#9b93ab","textAlign":"center"}}, [
                        "After the end you can keep playing for 100 % completion and challenges. There will be no new floors."
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isStash", (v) => [
                " ",
                comp("Stash", {"embedded": r(v, "true"), "game": r(v, "stashGame")}),
                " "
              ]),
            " ",
            iff(v, "isStats", (v) => [
                " ",
                comp("Stats", {"embedded": r(v, "true"), "stats": r(v, "statsObj"), "onBack": r(v, "goMore")}),
                " "
              ]),
            " ",
            iff(v, "isMore", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"10px 12px 16px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("img", {"src": "art/icon.png", "alt": "", style: {"width":"36px","height":"36px","border":"2px solid #000","boxShadow":"2px 2px 0 #000"}}, []),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ffb43a"}}, [
                            "MORE"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"20px","color":"#b3aac2"}}, [
                            "Completion"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"26px","lineHeight":"1","color":"#5be37a"}}, [
                            txt("", r(v, "compText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"height":"10px","background":"#0b0a12","border":"2px solid #000"}}, [
                        el("div", {style: css(cat("height: 100%; width: ", r(v, "compPct"), "; background: #5be37a;"))}, [])
                      ]),
                    " ",
                    each(v, "moreRows", "m", (v) => [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "m.go"), style: css(cat("display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 8px 12px; background: #17141f; border: 2px solid #3a3047; box-shadow: 3px 3px 0 #000; cursor: pointer; text-align: left; font-family: 'VT323', monospace; color: #f2e9d8; opacity: ", r(v, "m.op"), ";"))}, [
                            " ",
                            el("img", {"src": r(v, "m.icon"), "alt": "", style: {"width":"36px","height":"36px","imageRendering":"pixelated"}}, []),
                            " ",
                            el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"3px"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px"}}, [
                                    txt("", r(v, "m.n"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"19px","lineHeight":"1","color":"#b3aac2"}}, [
                                    txt("", r(v, "m.d"), "")
                                  ]),
                                " "
                              ]),
                            " ",
                            el("svg", {"viewBox": "0 0 6 8", "width": "9", "height": "12", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "0", "y": "0", "width": "2", "height": "8", "fill": "#6b6178"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "4", "fill": "#6b6178"}, []),
                                el("rect", {"x": "4", "y": "3", "width": "2", "height": "2", "fill": "#6b6178"}, [])
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","color":"#6b6178","textAlign":"center","marginTop":"6px"}}, [
                        "Signed in with Google · Hustle Heights v0.4"
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isAlbum", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"10px 12px 24px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#ffd36a"}}, [
                            "COLLECTION"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"20px","color":"#b3aac2"}}, [
                            txt("", r(v, "albPct"), " complete")
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#9b93ab"}}, [
                        "Every loot type you break and every boss you beat gets a page. Each full city row pays a one-time bonus."
                      ]),
                    " ",
                    each(v, "albSets", "s", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"8px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000"}}, [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"baseline","gap":"8px"}}, [
                                " ",
                                el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "s.col"), ";"))}, [
                                    txt("", r(v, "s.n"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","color":"#b3aac2"}}, [
                                    txt("", r(v, "s.have"), "")
                                  ]),
                                " ",
                                el("span", {style: css(cat("margin-left: auto; font-size: 18px; color: ", r(v, "s.rcol"), ";"))}, [
                                    txt("", r(v, "s.rew"), "")
                                  ]),
                                " "
                              ]),
                            " ",
                            el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"4px"}}, [
                                " ",
                                each(v, "s.items", "it", (v) => [
                                    " ",
                                    el("div", {"title": r(v, "it.n"), style: css(cat("aspect-ratio: 1; display: flex; align-items: center; justify-content: center; background: #0b0a12; border: 2px solid ", r(v, "it.bd"), "; overflow: hidden;"))}, [
                                        " ",
                                        el("img", {"src": r(v, "it.img"), "alt": r(v, "it.n"), style: css(cat("width: 100%; height: 100%; object-fit: ", r(v, "it.fit"), "; filter: ", r(v, "it.flt"), "; image-rendering: auto;"))}, []),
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
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isPrivacy", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"10px","padding":"10px 12px 24px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#ffb43a"}}, [
                            "SETTINGS & PRIVACY"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px"}}, [
                        " ",
                        each(v, "setRows", "s", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "s.go"), style: css(cat("min-height: 54px; display: flex; align-items: center; gap: 10px; padding: 6px 10px; background: #17141f; border: 2px solid #3a3047; cursor: pointer; text-align: left; font-family: 'VT323', monospace; opacity: ", r(v, "s.op"), ";"))}, [
                                " ",
                                el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"3px"}}, [
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                        txt("", r(v, "s.n"), "")
                                      ]),
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                        txt("", r(v, "s.d"), "")
                                      ])
                                  ]),
                                " ",
                                el("span", {style: css(cat("min-width: 52px; padding: 4px 6px; background: ", r(v, "s.bg"), "; border: 2px solid #000; font-family: 'Press Start 2P', monospace; font-size: 8px; color: ", r(v, "s.fg"), "; text-align: center;"))}, [
                                    txt("", r(v, "s.v"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "WHAT STAYS ON YOUR PHONE"
                          ]),
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "Your save game and your age group. Nothing leaves your phone unless you join the leaderboard."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "WHAT WE NEVER DO"
                          ]),
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "No ads. No tracking. No analytics. No data sold or shared. No account needed to play."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "LEADERBOARD (OPTIONAL)"
                          ]),
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "Only if you join: nickname, best floor, prestige %, completion. Stored on EU servers. Leave and it is deleted. Under 16 only with a parent’s OK."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "BUYING THINGS"
                          ]),
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "Optional and never needed to finish. No loot boxes, no timers on offers. Real-money shop only for players 18+. Every diamond price shows its euro value. Paid items you get right away end your 14-day right to cancel, we always ask first."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "ARTWORK: NO RIGHTS RESERVED"
                          ]),
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "All pictures in this game were made with AI image tools. Under German law such pictures are usually not protected by copyright, and we claim no rights to them. Anyone may copy and use them for free, for any purpose."
                          ]),
                        el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#b3aac2"}}, [
                            "This does not cover the game name, the code or the fonts (Press Start 2P and VT323, SIL Open Font License)."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "CONTACT"
                          ]),
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                            "Publisher, address and privacy contact: see Imprint in the store listing."
                          ])
                      ]),
                    " "
                  ]),
                " "
              ]),
            " ",
            iff(v, "isShop", (v) => [
                " ",
                el("div", {style: {"display":"flex","flexDirection":"column","gap":"12px","padding":"10px 12px 24px"}}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goMore"), "aria-label": "Back", style: {"width":"44px","height":"44px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","display":"flex","alignItems":"center","justifyContent":"center"}}, [
                            " ",
                            el("svg", {"viewBox": "0 0 8 8", "width": "16", "height": "16", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                el("rect", {"x": "1", "y": "3", "width": "7", "height": "2", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "2", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "2", "y": "5", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "1", "width": "2", "height": "1", "fill": "#f2e9d8"}, []),
                                el("rect", {"x": "3", "y": "6", "width": "2", "height": "1", "fill": "#f2e9d8"}, [])
                              ]),
                            " "
                          ]),
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"13px","color":"#ffb43a"}}, [
                            "SHOP"
                          ]),
                        " ",
                        el("span", {style: {"marginLeft":"auto","fontSize":"19px","color":"#b3aac2"}}, [
                            "Optional"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"padding":"8px 10px","background":"#0f1a14","border":"2px solid #2c8a45"}}, [
                        el("span", {style: {"fontSize":"19px","lineHeight":"1.05","color":"#c8f5d4"}}, [
                            "Everything in the game can be earned by playing. You can finish the whole game without paying anything. Purchases only save time, they never add floors."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px","padding":"8px 10px","background":"#17141f","border":"2px solid #3a3047"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","lineHeight":"1.5","color":"#ffd36a"}}, [
                            "NO LOOT BOXES"
                          ]),
                        el("span", {style: {"fontSize":"18px","lineHeight":"1.05","color":"#d6cde3"}}, [
                            "Nothing here is random. Every box shows exactly what is inside: Street Box = 25 diamonds + 1 Fake ID · Vault Box = 100 diamonds + 1 Burner Phone + 1 Rep Shard · Gold Box = 400 diamonds + 1 Rep Crystal. Diamond prices always show the euro value (based on the 100-diamond pack, €0.99)."
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 10px","background":"#17141f","border":"2px solid #3a3047","boxShadow":"3px 3px 0 #000"}}, [
                        " ",
                        el("img", {"src": r(v, "freeIcon"), "alt": "", style: {"width":"40px","height":"36px","imageRendering":"pixelated"}}, []),
                        " ",
                        el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"3px"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                "FREE BOX"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                "Every 15 min: 25 diamonds + 1 Fake ID. Always the same."
                              ]),
                            " "
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "freeClaim"), style: css(cat("min-width: 78px; min-height: 44px; background: ", r(v, "freeBg"), "; border: 3px solid #000; color: ", r(v, "freeFg"), "; font-family: 'VT323', monospace; font-size: 22px; cursor: pointer;"))}, [
                            txt("", r(v, "freeLabel"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "shopLocked", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"12px 10px","background":"#2a0d10","border":"2px solid #ff6b6b","boxShadow":"3px 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","lineHeight":"1.5","color":"#ff8f8f"}}, [
                                "REAL-MONEY SHOP IS OFF"
                              ]),
                            el("span", {style: {"fontSize":"19px","lineHeight":"1.05","color":"#f2e9d8"}}, [
                                txt("", r(v, "shopLockText"), "")
                              ])
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "shopEur", (v) => [
                        " ",
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#a32a2a","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "PERK BUNDLES"
                              ])
                          ]),
                        " ",
                        each(v, "bundleRows", "P", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px 8px 8px 6px","background":"#12324a","border":"3px solid #000","boxShadow":"inset 0 0 0 2px #2a6a90, 3px 3px 0 #000"}}, [
                                " ",
                                el("div", {style: {"position":"relative","width":"62px","height":"56px","flex":"none"}}, [
                                    " ",
                                    el("img", {"src": r(v, "P.i1"), "alt": "", style: {"position":"absolute","left":"0","top":"0","width":"36px","height":"36px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("img", {"src": r(v, "P.i2"), "alt": "", style: {"position":"absolute","right":"0","bottom":"0","width":"36px","height":"36px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("span", {style: {"position":"absolute","left":"0","bottom":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ff8a2b","textShadow":"2px 2px 0 #000"}}, [
                                        txt("", r(v, "P.x"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","alignItems":"center","gap":"5px","padding":"6px 4px","background":"#0b0a12","border":"2px solid #000"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","lineHeight":"1.5","color":"#ffd36a","textAlign":"center"}}, [
                                        txt("", r(v, "P.n"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"display":"flex","alignItems":"center","gap":"6px","fontSize":"20px","lineHeight":"1","color":"#f2e9d8"}}, [
                                        "Bonus ",
                                        el("svg", {"viewBox": "0 0 8 8", "width": "12", "height": "12", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                            el("rect", {"x": "2", "y": "1", "width": "4", "height": "1", "fill": "#bdeeff"}, []),
                                            el("rect", {"x": "1", "y": "2", "width": "6", "height": "2", "fill": "#6fd3ff"}, []),
                                            el("rect", {"x": "2", "y": "4", "width": "4", "height": "1", "fill": "#3aa0d6"}, []),
                                            el("rect", {"x": "3", "y": "5", "width": "2", "height": "1", "fill": "#3aa0d6"}, [])
                                          ]),
                                        txt(" ", r(v, "P.bonus"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "P.go"), style: css(cat("min-width: 78px; min-height: 48px; padding: 0 8px; background: ", r(v, "P.bg"), "; border: 3px solid #000; box-shadow: inset 0 -4px 0 rgba(0,0,0,.3), 2px 2px 0 #000; color: ", r(v, "P.fg"), "; font-family: 'VT323', monospace; font-size: 24px; line-height: 1; cursor: pointer;"))}, [
                                    txt("", r(v, "P.label"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"6px","padding":"8px 10px","background":"#0b0a12","border":"2px solid #2a6a90"}}, [
                            " ",
                            el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#f2e9d8","textAlign":"center"}}, [
                                "Owning all 5 perks reveals the ",
                                el("span", {style: {"color":"#ffd36a"}}, [
                                    "Founders Bundle"
                                  ]),
                                "."
                              ]),
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                                " ",
                                el("div", {style: {"flex":"1","display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"3px"}}, [
                                    " ",
                                    each(v, "perkPips", "q", (v) => [
                                        el("span", {style: css(cat("height: 8px; background: ", r(v, "q.c"), "; border: 1px solid #000;"))}, [])
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "founderOpen"), style: {"display":"flex","alignItems":"center","gap":"6px","padding":"4px 8px","background":"#17141f","border":"2px solid #5be37a","cursor":"pointer","fontFamily":"'VT323', monospace","fontSize":"19px","color":"#ffd36a"}}, [
                                    el("span", {style: {"width":"16px","height":"16px","display":"flex","alignItems":"center","justifyContent":"center","background":"#2c8a45","border":"2px solid #000","fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#f2e9d8"}}, [
                                        "i"
                                      ]),
                                    "Founder info"
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#a32a2a","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "PERKS · FOREVER"
                              ])
                          ]),
                        " ",
                        each(v, "perkRows2", "P", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 8px 6px 6px","background":"#2a0d10","border":"3px solid #000","boxShadow":"inset 0 0 0 2px #a32a2a, 3px 3px 0 #000"}}, [
                                " ",
                                el("div", {style: {"position":"relative","width":"50px","height":"48px","flex":"none"}}, [
                                    " ",
                                    el("img", {"src": r(v, "P.icon"), "alt": "", style: {"position":"absolute","left":"0","top":"0","width":"40px","height":"40px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("span", {style: {"position":"absolute","right":"0","bottom":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ff8a2b","textShadow":"2px 2px 0 #000"}}, [
                                        txt("", r(v, "P.x"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"3px","padding":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                        txt("", r(v, "P.n"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                        txt("", r(v, "P.d"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "P.go"), style: css(cat("min-width: 78px; min-height: 48px; padding: 0 8px; background: ", r(v, "P.bg"), "; border: 3px solid #000; box-shadow: inset 0 -4px 0 rgba(0,0,0,.3), 2px 2px 0 #000; color: ", r(v, "P.fg"), "; font-family: 'VT323', monospace; font-size: 24px; line-height: 1; cursor: pointer;"))}, [
                                    txt("", r(v, "P.label"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#a32a2a","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "BOOSTS · FOREVER"
                              ])
                          ]),
                        " ",
                        each(v, "boostRows", "P", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 8px 6px 6px","background":"#2a0d10","border":"3px solid #000","boxShadow":"inset 0 0 0 2px #a32a2a, 3px 3px 0 #000"}}, [
                                " ",
                                el("div", {style: {"position":"relative","width":"50px","height":"48px","flex":"none"}}, [
                                    " ",
                                    el("img", {"src": r(v, "P.icon"), "alt": "", style: {"position":"absolute","left":"0","top":"0","width":"40px","height":"40px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("span", {style: {"position":"absolute","right":"0","bottom":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ff8a2b","textShadow":"2px 2px 0 #000"}}, [
                                        txt("", r(v, "P.x"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"3px","padding":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                        txt("", r(v, "P.n"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                        txt("", r(v, "P.d"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "P.go"), style: css(cat("min-width: 78px; min-height: 48px; padding: 0 8px; background: ", r(v, "P.bg"), "; border: 3px solid #000; box-shadow: inset 0 -4px 0 rgba(0,0,0,.3), 2px 2px 0 #000; color: ", r(v, "P.fg"), "; font-family: 'VT323', monospace; font-size: 24px; line-height: 1; cursor: pointer;"))}, [
                                    txt("", r(v, "P.label"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#b0601a","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "OFFERS"
                              ])
                          ]),
                        " ",
                        each(v, "offerRows", "P", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"6px 8px 6px 6px","background":"#2a1a08","border":"3px solid #000","boxShadow":"inset 0 0 0 2px #b0601a, 3px 3px 0 #000"}}, [
                                " ",
                                el("div", {style: {"position":"relative","width":"50px","height":"48px","flex":"none"}}, [
                                    " ",
                                    el("img", {"src": r(v, "P.icon"), "alt": "", style: {"position":"absolute","left":"0","top":"0","width":"40px","height":"40px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                    " ",
                                    el("span", {style: {"position":"absolute","right":"0","bottom":"0","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#ff8a2b","textShadow":"2px 2px 0 #000"}}, [
                                        txt("", r(v, "P.x"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("div", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"3px","padding":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                                    " ",
                                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                        txt("", r(v, "P.n"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                        txt("", r(v, "P.d"), "")
                                      ]),
                                    " "
                                  ]),
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "P.go"), style: css(cat("min-width: 78px; min-height: 48px; padding: 0 8px; background: ", r(v, "P.bg"), "; border: 3px solid #000; box-shadow: inset 0 -4px 0 rgba(0,0,0,.3), 2px 2px 0 #000; color: ", r(v, "P.fg"), "; font-family: 'VT323', monospace; font-size: 24px; line-height: 1; cursor: pointer;"))}, [
                                    txt("", r(v, "P.label"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#1f5a8a","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "DIAMONDS"
                              ])
                          ]),
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"8px"}}, [
                            " ",
                            each(v, "gemRows", "d", (v) => [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "d.go"), style: {"position":"relative","display":"flex","flexDirection":"column","alignItems":"center","gap":"4px","padding":"10px 4px 0","background":"#121a24","border":"2px solid #2a4a6a","boxShadow":"2px 2px 0 #000","cursor":"pointer","fontFamily":"'VT323', monospace","overflow":"hidden"}}, [
                                    " ",
                                    iff(v, "d.hasBonus", (v) => [
                                        el("span", {style: {"position":"absolute","top":"0","right":"0","padding":"2px 4px","background":"#5be37a","fontFamily":"'Press Start 2P', monospace","fontSize":"6px","color":"#0b0a12"}}, [
                                            txt("", r(v, "d.bonus"), "")
                                          ])
                                      ]),
                                    " ",
                                    el("span", {style: {"height":"54px","display":"flex","alignItems":"center"}}, [
                                        el("img", {"src": r(v, "d.icon"), "alt": "", style: {"maxWidth":"62px","maxHeight":"54px","imageRendering":"pixelated"}}, [])
                                      ]),
                                    " ",
                                    el("span", {style: {"fontSize":"24px","lineHeight":"1","color":"#bdeeff"}}, [
                                        txt("", r(v, "d.amt"), "")
                                      ]),
                                    " ",
                                    el("span", {style: {"alignSelf":"stretch","padding":"6px 0","background":"#ff4d4d","borderTop":"2px solid #000","fontSize":"22px","lineHeight":"1","color":"#f2e9d8"}}, [
                                        txt("", r(v, "d.price"), "")
                                      ]),
                                    " "
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " ",
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#2c6a90","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "VALUE BUNDLES"
                              ])
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px"}}, [
                            " ",
                            each(v, "megaRows", "m", (v) => [
                                " ",
                                el("div", {style: {"display":"flex","flexDirection":"column","gap":"8px","padding":"10px","background":"#12324a","border":"3px solid #000","boxShadow":"inset 0 0 0 2px #2a6a90, 3px 3px 0 #000"}}, [
                                    " ",
                                    el("div", {style: {"display":"flex","alignItems":"center","gap":"10px"}}, [
                                        " ",
                                        el("div", {style: {"position":"relative","width":"62px","height":"52px","flex":"none"}}, [
                                            " ",
                                            el("img", {"src": r(v, "m.i1"), "alt": "", style: {"position":"absolute","left":"0","top":"0","width":"40px","height":"40px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                            " ",
                                            el("img", {"src": r(v, "m.i2"), "alt": "", style: {"position":"absolute","right":"0","bottom":"0","width":"34px","height":"34px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                            " "
                                          ]),
                                        " ",
                                        el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"4px"}}, [
                                            " ",
                                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#f2e9d8"}}, [
                                                txt("", r(v, "m.n"), "")
                                              ]),
                                            " ",
                                            el("span", {style: {"alignSelf":"flex-start","padding":"2px 5px","background":"#5be37a","border":"2px solid #000","fontFamily":"'Press Start 2P', monospace","fontSize":"6px","color":"#0b0a12"}}, [
                                                txt("", r(v, "m.v"), "")
                                              ]),
                                            " "
                                          ]),
                                        " ",
                                        el("button", {"type": "button", "onClick": r(v, "m.go"), style: {"minWidth":"80px","minHeight":"44px","padding":"0 8px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -4px 0 #c47f12, 2px 2px 0 #000","color":"#1a1205","fontFamily":"'VT323', monospace","fontSize":"22px","lineHeight":"1","cursor":"pointer"}}, [
                                            txt("", r(v, "m.price"), "")
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"2px 10px"}}, [
                                        " ",
                                        each(v, "m.items", "q", (v) => [
                                            el("span", {style: {"fontSize":"18px","lineHeight":"1.05","color":"#bdeeff"}}, [
                                                txt("✓ ", r(v, "q.x"), "")
                                              ])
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
                        el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#2c8a45","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                                "ITEMS"
                              ])
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","color":"#b3aac2","marginTop":"-4px"}}, [
                            "Every item here also drops in the game. Buying just saves time."
                          ]),
                        " ",
                        el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"8px"}}, [
                            " ",
                            each(v, "packRows", "p", (v) => [
                                " ",
                                el("button", {"type": "button", "onClick": r(v, "p.go"), style: css(cat("display: flex; flex-direction: column; align-items: stretch; gap: 6px; padding: 8px 8px 0; background: #17141f; border: 2px solid ", r(v, "p.col"), "; box-shadow: 2px 2px 0 #000; cursor: pointer; text-align: left; font-family: 'VT323', monospace; color: #f2e9d8; overflow: hidden;"))}, [
                                    " ",
                                    el("span", {style: {"display":"flex","alignItems":"center","gap":"8px"}}, [
                                        " ",
                                        el("img", {"src": r(v, "p.icon"), "alt": "", style: {"width":"34px","height":"34px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                        " ",
                                        el("span", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"6px","lineHeight":"1.5"}}, [
                                                txt("", r(v, "p.n"), "")
                                              ]),
                                            el("span", {style: {"fontSize":"16px","lineHeight":"1","color":"#b3aac2"}}, [
                                                txt("", r(v, "p.d"), "")
                                              ])
                                          ]),
                                        " "
                                      ]),
                                    " ",
                                    el("span", {style: {"margin":"0 -8px","padding":"5px 0","background":"#ffb43a","borderTop":"2px solid #000","fontSize":"21px","lineHeight":"1","color":"#1a1205","textAlign":"center"}}, [
                                        txt("", r(v, "p.price"), "")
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
                    el("div", {style: {"position":"relative","alignSelf":"flex-start","margin":"8px 0 0 -12px","padding":"8px 40px 8px 16px","background":"#4a2a72","borderTop":"3px solid #ffb43a","borderBottom":"3px solid #ffb43a","clipPath":"polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)","boxShadow":"0 3px 0 #000"}}, [
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","color":"#f2e9d8","textShadow":"2px 2px 0 #000"}}, [
                            "CONSUMABLES"
                          ])
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","color":"#b3aac2","marginTop":"-4px"}}, [
                        "Paid with diamonds. They go straight to your Stash."
                      ]),
                    " ",
                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"8px"}}, [
                        " ",
                        each(v, "itemRows", "i", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "i.go"), style: css(cat("display: flex; align-items: center; gap: 8px; padding: 8px; background: #17141f; border: 2px solid ", r(v, "i.col"), "; box-shadow: 2px 2px 0 #000; cursor: pointer; text-align: left; font-family: 'VT323', monospace; color: #f2e9d8;"))}, [
                                " ",
                                el("img", {"src": r(v, "i.icon"), "alt": "", style: {"width":"34px","height":"34px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                                " ",
                                el("span", {style: {"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"3px"}}, [
                                    " ",
                                    el("span", {style: {"fontSize":"19px","lineHeight":"1"}}, [
                                        txt("", r(v, "i.n"), "")
                                      ]),
                                    " ",
                                    el("span", {style: css(cat("display: flex; align-items: center; gap: 4px; font-size: 20px; line-height: 1; color: ", r(v, "i.costCol"), ";"))}, [
                                        el("svg", {"viewBox": "0 0 8 8", "width": "12", "height": "12", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                                            el("rect", {"x": "2", "y": "1", "width": "4", "height": "1", "fill": "#bdeeff"}, []),
                                            el("rect", {"x": "1", "y": "2", "width": "6", "height": "2", "fill": "#6fd3ff"}, []),
                                            el("rect", {"x": "2", "y": "4", "width": "4", "height": "1", "fill": "#3aa0d6"}, []),
                                            el("rect", {"x": "3", "y": "5", "width": "2", "height": "1", "fill": "#3aa0d6"}, [])
                                          ]),
                                        txt("", r(v, "i.cost"), ""),
                                        el("span", {style: {"fontSize":"17px","color":"#9b93ab"}}, [
                                            txt("≈ ", r(v, "i.eur"), "")
                                          ])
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
                    el("div", {style: {"display":"flex","justifyContent":"center","gap":"18px","marginTop":"6px"}}, [
                        " ",
                        el("a", {"href": "#", "onClick": r(v, "restoreBuys"), style: {"fontSize":"19px"}}, [
                            "Restore purchases"
                          ]),
                        " ",
                        el("a", {"href": "#", style: {"fontSize":"19px"}}, [
                            "Terms"
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "goPrivacy"), style: {"padding":"0","background":"none","border":"0","cursor":"pointer","fontFamily":"'VT323', monospace","fontSize":"19px","color":"#ffb43a","textDecoration":"underline"}}, [
                            "Privacy & rights"
                          ]),
                        " ",
                        el("a", {"href": "#", style: {"fontSize":"19px"}}, [
                            "Redeem code"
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
        el("nav", {"aria-label": "Main", style: {"flex":"none","display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","background":"#14111c","borderTop":"2px solid #3a3047","padding":"6px 4px 14px"}}, [
            " ",
            el("button", {"type": "button", "onClick": r(v, "goHustle"), style: css(cat("display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 46px; justify-content: center; background: none; border: 0; cursor: pointer; color: ", r(v, "navHustle"), ";"))}, [
                " ",
                el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "2", "y": "3", "width": "12", "height": "3", "fill": "currentColor"}, []),
                    el("rect", {"x": "3", "y": "6", "width": "10", "height": "8", "fill": "currentColor"}, []),
                    el("rect", {"x": "7", "y": "9", "width": "2", "height": "5", "fill": "#14111c"}, []),
                    el("rect", {"x": "4", "y": "8", "width": "2", "height": "2", "fill": "#14111c"}, [])
                  ]),
                " ",
                el("span", {style: {"fontFamily":"'VT323', monospace","fontSize":"18px","lineHeight":"1"}}, [
                    "Hustle"
                  ]),
                " "
              ]),
            " ",
            el("button", {"type": "button", "onClick": r(v, "goFence"), style: css(cat("position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 46px; justify-content: center; background: none; border: 0; cursor: pointer; color: ", r(v, "navFence"), ";"))}, [
                " ",
                el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "6", "y": "2", "width": "4", "height": "1", "fill": "currentColor"}, []),
                    el("rect", {"x": "5", "y": "3", "width": "1", "height": "2", "fill": "currentColor"}, []),
                    el("rect", {"x": "10", "y": "3", "width": "1", "height": "2", "fill": "currentColor"}, []),
                    el("rect", {"x": "2", "y": "5", "width": "12", "height": "9", "fill": "currentColor"}, []),
                    el("rect", {"x": "7", "y": "8", "width": "2", "height": "2", "fill": "#14111c"}, [])
                  ]),
                " ",
                iff(v, "dotBench", (v) => [
                    el("span", {style: {"position":"absolute","top":"4px","left":"calc(50% + 9px)","width":"8px","height":"8px","background":"#ff4d4d","border":"2px solid #000"}}, [])
                  ]),
                " ",
                el("span", {style: {"fontFamily":"'VT323', monospace","fontSize":"18px","lineHeight":"1"}}, [
                    "Bench"
                  ]),
                " "
              ]),
            " ",
            el("button", {"type": "button", "onClick": r(v, "goCrew"), style: css(cat("position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 46px; justify-content: center; background: none; border: 0; cursor: pointer; color: ", r(v, "navCrew"), ";"))}, [
                " ",
                el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "3", "y": "3", "width": "4", "height": "4", "fill": "currentColor"}, []),
                    el("rect", {"x": "2", "y": "8", "width": "6", "height": "6", "fill": "currentColor"}, []),
                    el("rect", {"x": "9", "y": "4", "width": "4", "height": "4", "fill": "currentColor"}, []),
                    el("rect", {"x": "8", "y": "9", "width": "6", "height": "5", "fill": "currentColor"}, [])
                  ]),
                " ",
                iff(v, "dotCrew", (v) => [
                    el("span", {style: {"position":"absolute","top":"4px","left":"calc(50% + 9px)","width":"8px","height":"8px","background":"#ff4d4d","border":"2px solid #000"}}, [])
                  ]),
                " ",
                el("span", {style: {"fontFamily":"'VT323', monospace","fontSize":"18px","lineHeight":"1"}}, [
                    "Crew"
                  ]),
                " "
              ]),
            " ",
            el("button", {"type": "button", "onClick": r(v, "goStash"), style: css(cat("display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 46px; justify-content: center; background: none; border: 0; cursor: pointer; font-family: 'VT323', monospace; color: ", r(v, "navStash"), ";"))}, [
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
            el("button", {"type": "button", "onClick": r(v, "goMore"), style: css(cat("position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 46px; justify-content: center; background: none; border: 0; cursor: pointer; font-family: 'VT323', monospace; color: ", r(v, "navMore"), ";"))}, [
                " ",
                el("svg", {"viewBox": "0 0 16 16", "width": "22", "height": "22", "shape-rendering": "crispEdges", "aria-hidden": "true"}, [
                    el("rect", {"x": "1", "y": "7", "width": "3", "height": "3", "fill": "currentColor"}, []),
                    el("rect", {"x": "6", "y": "7", "width": "3", "height": "3", "fill": "currentColor"}, []),
                    el("rect", {"x": "11", "y": "7", "width": "3", "height": "3", "fill": "currentColor"}, [])
                  ]),
                " ",
                iff(v, "dotMore", (v) => [
                    el("span", {style: {"position":"absolute","top":"4px","left":"calc(50% + 9px)","width":"8px","height":"8px","background":"#ff4d4d","border":"2px solid #000"}}, [])
                  ]),
                " ",
                el("span", {style: {"fontSize":"18px","lineHeight":"1"}}, [
                    "More"
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "awayOn", (v) => [
            " ",
            el("div", {style: {"position":"absolute","inset":"0","zIndex":"50","display":"flex","alignItems":"center","justifyContent":"center","padding":"20px","background":"rgba(5,4,10,.86)"}}, [
                " ",
                el("div", {"role": "dialog", "aria-label": "While you were away", style: {"width":"100%","display":"flex","flexDirection":"column","gap":"10px","padding":"16px 14px","background":"#120f1a","border":"3px solid #6fd3ff","boxShadow":"5px 5px 0 #000"}}, [
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"11px","lineHeight":"1.5","color":"#6fd3ff"}}, [
                        "WHILE YOU WERE AWAY"
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"baseline","justifyContent":"space-between"}}, [
                        el("span", {style: {"fontSize":"20px","color":"#b3aac2"}}, [
                            "Away for"
                          ]),
                        el("span", {style: {"fontSize":"30px","lineHeight":"1","color":"#f2e9d8"}}, [
                            txt("", r(v, "awayTime"), "")
                          ])
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","gap":"4px"}}, [
                        " ",
                        el("div", {style: {"height":"12px","background":"#0b0a12","border":"2px solid #000"}}, [
                            el("div", {style: css(cat("height: 100%; width: ", r(v, "awayPct"), "; background: ", r(v, "awayBarCol"), ";"))}, [])
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#9b93ab"}}, [
                            txt("", r(v, "awayCapText"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"6px"}}, [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"2px","padding":"8px","background":"#17141f","border":"2px solid #3a3047"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#9b93ab"}}, [
                                "CREW CASH"
                              ]),
                            el("span", {style: {"fontSize":"26px","lineHeight":"1","color":"#5be37a"}}, [
                                txt("", r(v, "awayCash"), "")
                              ])
                          ]),
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","gap":"2px","padding":"8px","background":"#17141f","border":"2px solid #3a3047"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"7px","color":"#9b93ab"}}, [
                                "LOOT"
                              ]),
                            el("span", {style: {"fontSize":"26px","lineHeight":"1","color":"#ffd36a"}}, [
                                txt("", r(v, "awayLoot"), "")
                              ])
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"19px","lineHeight":"1.1","color":"#d6cde3"}}, [
                        txt("", r(v, "awayBoss"), "")
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"17px","lineHeight":"1.1","color":"#6b6178"}}, [
                        txt("", r(v, "awayRate"), "")
                      ]),
                    " ",
                    iff(v, "awayTipOn", (v) => [
                        el("button", {"type": "button", "onClick": r(v, "awaySpend"), style: {"minHeight":"44px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -4px 0 #c47f12, 2px 2px 0 #000","color":"#1a1205","fontFamily":"'Press Start 2P', monospace","fontSize":"9px","cursor":"pointer"}}, [
                            txt("", r(v, "awayTip"), "")
                          ])
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "awayCollect"), style: css(cat("min-height: 52px; background: ", r(v, "awayBtnBg"), "; border: 2px solid #000; box-shadow: inset 0 -4px 0 rgba(0,0,0,.25), 2px 2px 0 #000; color: #0b0a12; font-family: 'Press Start 2P', monospace; font-size: 10px; cursor: pointer;"))}, [
                        txt("", r(v, "awayBtn"), "")
                      ]),
                    " "
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "showGift", (v) => [
            " ",
            el("div", {style: {"position":"absolute","left":"0","right":"0","top":"34px","bottom":"0","zIndex":"20"}}, [
                " ",
                comp("Gift", {"embedded": r(v, "true"), "onCollect": r(v, "giftCollect"), "onClose": r(v, "giftClose")}, {"position":"absolute","inset":"0"}),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "hasToast", (v) => [
            " ",
            el("div", {"role": "status", style: {"position":"absolute","left":"24px","right":"24px","bottom":"92px","zIndex":"30","display":"flex","alignItems":"center","gap":"10px","padding":"10px 12px","background":"#0f1a14","border":"2px solid #5be37a","boxShadow":"3px 3px 0 #000","pointerEvents":"none"}}, [
                " ",
                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#5be37a"}}, [
                    "DONE"
                  ]),
                " ",
                el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#f2e9d8"}}, [
                    txt("", r(v, "toastText"), "")
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "showSplash", (v) => [
            " ",
            el("button", {"type": "button", "onClick": r(v, "closeSplash"), "aria-label": "Tap to start", style: {"position":"absolute","inset":"0","zIndex":"60","padding":"0","border":"0","background":"#0b0a12","cursor":"pointer","display":"block"}}, [
                " ",
                el("img", {"src": "art/title.jpg", "alt": "Hustle Heights: Street Boss", style: {"position":"absolute","left":"-15px","top":"56px","width":"420px","height":"auto","display":"block","maskImage":"linear-gradient(#000 80%, transparent)","WebkitMaskImage":"linear-gradient(#000 80%, transparent)"}}, []),
                " ",
                el("span", {style: {"position":"absolute","left":"0","right":"0","top":"0","height":"96px","background":"linear-gradient(#0b0a12 56px, rgba(11,10,18,0))"}}, []),
                " ",
                el("span", {style: {"position":"absolute","left":"0","right":"0","bottom":"0","height":"240px","background":"linear-gradient(rgba(11,10,18,0), #0b0a12 60%)"}}, []),
                " ",
                el("span", {style: {"position":"absolute","left":"50%","bottom":"74px","transform":"translateX(-50%)","padding":"10px 18px","background":"#ffb43a","border":"3px solid #000","boxShadow":"inset 0 -4px 0 #c47f12, 4px 4px 0 #000","fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#1a1205","whiteSpace":"nowrap"}}, [
                    "TAP TO START"
                  ]),
                " ",
                el("span", {style: {"position":"absolute","left":"0","right":"0","bottom":"34px","textAlign":"center","fontFamily":"'VT323', monospace","fontSize":"20px","color":"#b3aac2"}}, [
                    "A real ending · free to finish · no ads"
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "showAge", (v) => [
            " ",
            el("div", {style: {"position":"absolute","inset":"0","zIndex":"55","display":"flex","alignItems":"center","justifyContent":"center","padding":"20px","background":"rgba(5,4,10,.92)"}}, [
                " ",
                el("div", {"role": "dialog", "aria-label": "How old are you", style: {"width":"100%","display":"flex","flexDirection":"column","gap":"10px","padding":"18px 14px","background":"#120f1a","border":"3px solid #ffb43a","boxShadow":"5px 5px 0 #000"}}, [
                    " ",
                    el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"11px","lineHeight":"1.5","color":"#ffb43a"}}, [
                        "ONE QUICK QUESTION"
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                        "How old are you? We ask once so the game follows EU rules for young players."
                      ]),
                    " ",
                    each(v, "ageOpts", "a", (v) => [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "a.go"), style: {"minHeight":"52px","display":"flex","flexDirection":"column","alignItems":"flex-start","justifyContent":"center","gap":"3px","padding":"6px 12px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","cursor":"pointer","textAlign":"left","fontFamily":"'VT323', monospace"}}, [
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#f2e9d8"}}, [
                                txt("", r(v, "a.n"), "")
                              ]),
                            el("span", {style: {"fontSize":"18px","lineHeight":"1","color":"#b3aac2"}}, [
                                txt("", r(v, "a.d"), "")
                              ])
                          ]),
                        " "
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"18px","lineHeight":"1.1","color":"#9b93ab"}}, [
                        "Only this choice is kept, on your phone. No birthday, no account, nothing sent."
                      ]),
                    " "
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "hasChalRes", (v) => [
            " ",
            el("div", {style: {"position":"absolute","inset":"0","zIndex":"45","display":"flex","alignItems":"center","justifyContent":"center","padding":"24px","background":"rgba(5,4,10,.8)"}}, [
                " ",
                el("div", {"role": "dialog", "aria-label": "Challenge result", style: css(cat("width: 100%; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 14px; background: #120f1a; border: 3px solid ", r(v, "chalResCol"), "; box-shadow: 5px 5px 0 #000; text-align: center;"))}, [
                    " ",
                    el("img", {"src": r(v, "chalResIcon"), "alt": "", style: {"width":"48px","height":"48px","imageRendering":"pixelated"}}, []),
                    " ",
                    el("span", {style: css(cat("font-family: 'Press Start 2P', monospace; font-size: 11px; line-height: 1.5; color: ", r(v, "chalResCol"), ";"))}, [
                        txt("", r(v, "chalResTitle"), "")
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"22px","lineHeight":"1.1","color":"#f2e9d8","textWrap":"pretty"}}, [
                        txt("", r(v, "chalResText"), "")
                      ]),
                    " ",
                    el("span", {style: {"fontSize":"19px","color":"#9b93ab"}}, [
                        "Your real run is back where you left it."
                      ]),
                    " ",
                    el("button", {"type": "button", "onClick": r(v, "chalResClose"), style: {"alignSelf":"stretch","minHeight":"48px","background":"#ffb43a","border":"2px solid #000","boxShadow":"inset 0 -4px 0 #c47f12, 2px 2px 0 #000","color":"#1a1205","fontFamily":"'Press Start 2P', monospace","fontSize":"9px","cursor":"pointer"}}, [
                        "BACK TO MY RUN"
                      ]),
                    " "
                  ]),
                " "
              ]),
            " "
          ]),
        " ",
        iff(v, "founderShow", (v) => [
            " ",
            el("div", {style: {"position":"absolute","inset":"0","zIndex":"35","display":"flex","flexDirection":"column","background":"rgba(5,4,10,.8)","padding":"44px 10px 12px"}}, [
                " ",
                el("div", {"role": "dialog", "aria-label": "Founders Bundle", style: {"flex":"1","minHeight":"0","overflowY":"auto","display":"flex","flexDirection":"column","gap":"8px","padding":"10px","background":"#12324a","border":"3px solid #000","boxShadow":"inset 0 0 0 2px #2a6a90, 5px 5px 0 #000"}}, [
                    " ",
                    el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"4px","padding":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                        " ",
                        el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"9px","color":"#ffd36a"}}, [
                            "FOUNDERS SO FAR: 1,204"
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#ffd36a","textAlign":"center"}}, [
                            "The Founders Bundle gives you all of this:"
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"6px"}}, [
                        " ",
                        each(v, "fBoxes", "f", (v) => [
                            " ",
                            el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"4px","padding":"8px 4px","background":"#0b0a12","border":"2px solid #000"}}, [
                                " ",
                                el("span", {style: {"height":"44px","display":"flex","alignItems":"center"}}, [
                                    el("img", {"src": r(v, "f.icon"), "alt": "", style: {"maxWidth":"54px","maxHeight":"44px","imageRendering":"pixelated"}}, [])
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"19px","lineHeight":"1","color":"#f2e9d8","textAlign":"center"}}, [
                                    txt("", r(v, "f.n"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    each(v, "fBig", "f", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"10px","padding":"8px","background":"#0b0a12","border":"2px solid #000"}}, [
                            " ",
                            el("img", {"src": r(v, "f.icon"), "alt": "", style: {"width":"40px","height":"40px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                            " ",
                            el("span", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"2px"}}, [
                                " ",
                                el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"8px","color":"#ffd36a"}}, [
                                    txt("", r(v, "f.n"), "")
                                  ]),
                                " ",
                                el("span", {style: {"fontSize":"18px","lineHeight":"1.05","color":"#f2e9d8"}}, [
                                    txt("", r(v, "f.d"), "")
                                  ]),
                                " "
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    each(v, "fRows", "f", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","alignItems":"center","gap":"8px","padding":"5px 8px","background":"#0b0a12","border":"2px solid #000"}}, [
                            " ",
                            el("img", {"src": r(v, "f.icon"), "alt": "", style: {"width":"24px","height":"24px","objectFit":"contain","imageRendering":"pixelated"}}, []),
                            " ",
                            el("span", {style: {"flex":"1","fontSize":"19px","lineHeight":"1","color":"#f2e9d8"}}, [
                                txt("", r(v, "f.n"), "")
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    el("div", {style: {"display":"flex","gap":"8px","marginTop":"4px"}}, [
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "founderClose"), style: {"flex":"1","minHeight":"50px","background":"#211c2b","border":"2px solid #3a3047","color":"#f2e9d8","fontFamily":"'Press Start 2P', monospace","fontSize":"9px","cursor":"pointer"}}, [
                            "CLOSE"
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "founderBuy"), style: css(cat("flex: 2; min-height: 50px; background: ", r(v, "fBtnBg"), "; border: 3px solid #000; color: ", r(v, "fBtnFg"), "; font-family: 'Press Start 2P', monospace; font-size: 9px; line-height: 1.5; cursor: pointer;"))}, [
                            txt("", r(v, "fBtn"), "")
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
        iff(v, "sheetOpen", (v) => [
            " ",
            el("div", {style: {"position":"absolute","inset":"0","zIndex":"40","display":"flex","flexDirection":"column","justifyContent":"flex-end","background":"rgba(5,4,10,.72)"}}, [
                " ",
                el("button", {"type": "button", "onClick": r(v, "sheetClose"), "aria-label": "Close", style: {"flex":"1","background":"none","border":"0","cursor":"pointer"}}, []),
                " ",
                el("div", {"role": "dialog", "aria-label": "Confirm purchase", style: css(cat("display: flex; flex-direction: column; gap: 12px; padding: 18px 16px 30px; background: #17141f; border-top: 3px solid ", r(v, "sheetCol"), "; box-shadow: 0 -4px 0 #000;"))}, [
                    " ",
                    el("div", {style: {"display":"flex","alignItems":"center","gap":"12px"}}, [
                        " ",
                        el("div", {style: css(cat("width: 64px; height: 64px; flex: none; display: flex; align-items: center; justify-content: center; background: #211c2b; border: 2px solid ", r(v, "sheetCol"), ";"))}, [
                            el("img", {"src": r(v, "sheetIcon"), "alt": "", style: {"maxWidth":"52px","maxHeight":"52px","imageRendering":"pixelated"}}, [])
                          ]),
                        " ",
                        el("div", {style: {"flex":"1","display":"flex","flexDirection":"column","gap":"4px"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"10px","lineHeight":"1.4","color":"#f2e9d8"}}, [
                                txt("", r(v, "sheetTitle"), "")
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"20px","lineHeight":"1.05","color":"#b3aac2","textWrap":"pretty"}}, [
                                txt("", r(v, "sheetDesc"), "")
                              ]),
                            " "
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "sheetAsk", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","justifyContent":"space-between","alignItems":"baseline","padding":"8px 0","borderTop":"2px solid #3a3047","borderBottom":"2px solid #3a3047"}}, [
                            " ",
                            el("span", {style: {"fontSize":"20px","color":"#b3aac2"}}, [
                                txt("", r(v, "sheetVia"), "")
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"28px","lineHeight":"1","color":"#f2e9d8"}}, [
                                txt("", r(v, "sheetPrice"), "")
                              ]),
                            " "
                          ]),
                        " ",
                        iff(v, "sheetIsEur", (v) => [
                            " ",
                            el("button", {"type": "button", "onClick": r(v, "sheetToggle"), "role": "checkbox", "aria-checked": r(v, "sheetOk"), style: css(cat("display: flex; align-items: flex-start; gap: 10px; padding: 8px; background: #0b0a12; border: 2px solid ", r(v, "sheetOkBd"), "; cursor: pointer; text-align: left; font-family: 'VT323', monospace;"))}, [
                                el("span", {style: css(cat("width: 24px; height: 24px; flex: none; display: flex; align-items: center; justify-content: center; background: #17141f; border: 2px solid ", r(v, "sheetOkBd"), "; font-size: 22px; line-height: 1; color: #5be37a;"))}, [
                                    txt("", r(v, "sheetOkMark"), "")
                                  ]),
                                el("span", {style: {"fontSize":"18px","lineHeight":"1.05","color":"#f2e9d8"}}, [
                                    "I want this delivered right now. I understand that I lose my 14-day right to cancel once it is delivered."
                                  ])
                              ]),
                            " "
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "sheetConfirm"), style: css(cat("min-height: 54px; background: ", r(v, "sheetBtnBg"), "; border: 2px solid #000; box-shadow: inset 0 -4px 0 rgba(0,0,0,.25), 3px 3px 0 #000; color: ", r(v, "sheetBtnFg"), "; font-family: 'Press Start 2P', monospace; font-size: 11px; cursor: pointer;"))}, [
                            txt("", r(v, "sheetBtn"), "")
                          ]),
                        " ",
                        el("span", {style: {"fontSize":"18px","color":"#6b6178","textAlign":"center"}}, [
                            txt("", r(v, "sheetNote"), "")
                          ]),
                        " "
                      ]),
                    " ",
                    iff(v, "sheetDone", (v) => [
                        " ",
                        el("div", {style: {"display":"flex","flexDirection":"column","alignItems":"center","gap":"6px","padding":"10px 0"}}, [
                            " ",
                            el("span", {style: {"fontFamily":"'Press Start 2P', monospace","fontSize":"12px","color":"#5be37a"}}, [
                                "THANKS, BOSS"
                              ]),
                            " ",
                            el("span", {style: {"fontSize":"21px","color":"#f2e9d8","textAlign":"center"}}, [
                                txt("", r(v, "sheetDoneText"), "")
                              ]),
                            " "
                          ]),
                        " ",
                        el("button", {"type": "button", "onClick": r(v, "sheetClose"), style: {"minHeight":"50px","background":"#211c2b","border":"2px solid #3a3047","boxShadow":"2px 2px 0 #000","color":"#f2e9d8","fontFamily":"'Press Start 2P', monospace","fontSize":"10px","cursor":"pointer"}}, [
                            "BACK TO SHOP"
                          ]),
                        " "
                      ]),
                    " "
                  ]),
                " "
              ]),
            " "
          ])
      ])
  ];
}
