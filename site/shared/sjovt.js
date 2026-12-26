/* =============================================================================
   SJOVT DANSK — shared runtime  (window.Sjovt)
   Load in <head> right after sjovt.css (synchronous, so the preloader covers the
   very first paint):   <script src="../shared/sjovt.js"></script>
   Provides: pixel sprites, preloader (real progress), page transitions,
   game chrome bar, feedback fx, screen-enter watcher.  Vanilla, no network.
   ============================================================================= */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, win = window;
  var scriptEl = doc.currentScript;
  var base = scriptEl ? scriptEl.src.replace(/[^\/]*$/, "") : "";           // …/shared/
  var homeUrl = base.replace(/shared\/$/, "index.html");
  var siteRoot = base.replace(/shared\/$/, "");                              // …/ (site root, for nav links)
  var mq = win.matchMedia ? win.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function reduced() { return mq.matches || root.getAttribute("data-sd-motion") === "off"; }
  function store(get, k, v) { try { return get ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch (e) { return null; } }

  root.classList.add("sd-page");

  /* ------------------------------------------------- theme + sound (US-040)
     One source of truth for every page. Theme: `sd:theme` = "dark" | "light"
     (raw string); absent = follow the OS. Applied here, synchronously in <head>,
     so the first paint already has the right theme. Sound effects: `dc:sound-enabled`
     (JSON true/false, same key DanskCore.ui.sound uses). Mute never affects TTS. */
  var THEME_KEY = "sd:theme", SOUND_KEY = "dc:sound-enabled";
  function lsGet(k) { try { return win.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { win.localStorage.setItem(k, v); } catch (e) { /* storage blocked: choice lasts for this page only */ } }
  /* Shared support locale (pilot, independent of exercise language). */
  var LOCALE_KEY = "sd.locale.v1", localeCodes = ["da", "en", "uk", "pl"];
  function validLocale(value) { return localeCodes.indexOf(value) !== -1 ? value : "da"; }
  var supportLocale = validLocale(lsGet(LOCALE_KEY));
  var chromeText = {
    da: { language:"Støttesprog", pilot:"Danske øvelser · vælg støttesprog", fallback:"Oversættelsen er ikke tilgængelig. Genindlæs siden." },
    en: { language:"Support language", pilot:"Danish exercises · choose support language", fallback:"Translation is unavailable on this page. Reload the page." },
    uk: { language:"Мова пояснень", pilot:"Завдання данською · оберіть мову пояснень", fallback:"Переклад на цій сторінці недоступний. Оновіть сторінку." },
    pl: { language:"Język pomocniczy", pilot:"Ćwiczenia po duńsku · wybierz język pomocniczy", fallback:"Tłumaczenie jest niedostępne na tej stronie. Odśwież stronę." }
  };
  var navText={
    da:{menu:"Menu",openMenu:"Åbn menu",closeMenu:"Luk menu",games:"Spil",more:"Mere",blog:"Blog",english:"English",home:"MENU",homeNotice:""},
    en:{menu:"Menu",openMenu:"Open menu",closeMenu:"Close menu",games:"Games",more:"More",blog:"Blog",english:"English guides",home:"MENU",homeNotice:"All 25 games have English, Ukrainian and Polish support. The exercises remain in Danish.",light:"LIGHT",dark:"DARK",toLight:"Switch to light mode",toDark:"Switch to dark mode",sound:"SOUND",muted:"SOUND ×",soundHelp:"Toggle sound effects (Danish read-aloud is unaffected)"},
    uk:{menu:"Меню",openMenu:"Відкрити меню",closeMenu:"Закрити меню",games:"Ігри",more:"Більше",blog:"Блог",english:"Посібники англійською",home:"МЕНЮ",homeNotice:"Усі 25 ігор мають англійські, українські й польські пояснення. Завдання залишаються данською.",light:"СВІТЛО",dark:"ТЕМНО",toLight:"Перейти до світлого режиму",toDark:"Перейти до темного режиму",sound:"ЗВУК",muted:"ЗВУК ×",soundHelp:"Увімкнути або вимкнути звукові ефекти (озвучення данською не змінюється)"},
    pl:{menu:"Menu",openMenu:"Otwórz menu",closeMenu:"Zamknij menu",games:"Gry",more:"Więcej",blog:"Blog",english:"Poradniki po angielsku",home:"MENU",homeNotice:"Wszystkie 25 gier ma wsparcie w języku angielskim, ukraińskim i polskim. Ćwiczenia pozostają po duńsku.",light:"JASNY",dark:"CIEMNY",toLight:"Przełącz na jasny motyw",toDark:"Przełącz na ciemny motyw",sound:"DŹWIĘK",muted:"DŹWIĘK ×",soundHelp:"Włącz lub wyłącz efekty dźwiękowe (duńskie odczytywanie na głos pozostaje bez zmian)"}
  };
  function setLocale(code, persist) {
    code = validLocale(code);
    if (persist) lsSet(LOCALE_KEY, code);
    if (supportLocale === code) return code;
    supportLocale = code;
    paintLocaleCaption();
    notify("sd:localechange");
    return code;
  }
  function bindLocaleSelect(container, pilot) {
    var label = doc.createElement("label"), caption = doc.createElement("span");
    var select = doc.createElement("select"), notice = doc.createElement("span");
    label.className = "sd-locale";
    select.className = "sd-locale-select";
    [["da","Dansk"],["en","English"],["uk","Українська"],["pl","Polski"]].forEach(function(pair){
      var option=doc.createElement("option");option.value=pair[0];option.textContent=pair[1];option.lang=pair[0];select.appendChild(option);
    });
    notice.className = "sd-locale-notice";
    label.append(caption, select, notice);container.appendChild(label);
    function paint(){
      var text=chromeText[supportLocale]; caption.textContent=text.language;caption.lang=supportLocale;
      select.value=supportLocale;select.lang=supportLocale;
      notice.lang=supportLocale;
      notice.textContent=(pilot==="home"&&(" "+(root.getAttribute("data-sd-home-localized")||"")+" ").indexOf(" "+supportLocale+" ")!==-1)?navText[supportLocale].homeNotice:(gameRoute()?localeReady(supportLocale)?text.pilot:(supportLocale==="da"?"":text.fallback):pilot===true?text.pilot:(supportLocale==="da"?"":text.fallback));
      notice.hidden=!notice.textContent;
    }
    select.addEventListener("change",function(){setLocale(select.value,true);});
    win.addEventListener("sd:localechange",paint);win.addEventListener("sd:localeready",paint);paint();
    return select;
  }
  /* One visible flag chooser. Flags are local inline SVG, while names retain
     their own language. Without the matching CSS, retain the native selector
     in the drawer (and pilot) rather than expose an unstyled mixed-version bar. */
  var localeNames={da:"Dansk",uk:"Українська",en:"English",pl:"Polski"};
  var flagArt={
    da:'<svg viewBox="0 0 37 28"><path fill="#c60c30" d="M0 0h37v28H0z"/><path fill="#fff" d="M12 0h4v28h-4zM0 12h37v4H0z"/></svg>',
    uk:'<svg viewBox="0 0 30 20"><path fill="#0057b7" d="M0 0h30v10H0z"/><path fill="#ffd700" d="M0 10h30v10H0z"/></svg>',
    en:'<svg viewBox="0 0 60 30"><path fill="#012169" d="M0 0h60v30H0z"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path fill="#c8102e" d="M0 0l30 15h-4.5L0 2.25zM60 0L30 15v-2.25L55.5 0zM60 30L30 15h4.5L60 27.75zM0 30l30-15v2.25L4.5 30z"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/></svg>',
    pl:'<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#dc143c" d="M0 10h30v10H0z"/></svg>'
  };
  function flag(code){
    var holder=doc.createElement("span");holder.className="sd-flag-art";
    holder.setAttribute("aria-hidden","true");holder.innerHTML=flagArt[code];
    var svg=holder.firstElementChild;svg.setAttribute("focusable","false");
    return holder;
  }
  function flagsAvailable(){
    return !root.hasAttribute("data-sd-nobar") && win.getComputedStyle(root).getPropertyValue("--sd-flags-ui").trim()==="1";
  }
  function bindLocaleNotice(container,pilot){
    var notice=doc.createElement("p");notice.className="sd-locale-notice sd-locale-inline-notice";container.appendChild(notice);
    function paint(){var t=chromeText[supportLocale];notice.lang=supportLocale;notice.textContent=gameRoute()?localeReady(supportLocale)?t.pilot:(supportLocale==="da"?"":t.fallback):pilot?t.pilot:(supportLocale==="da"?"":t.fallback);notice.hidden=!notice.textContent;}
    win.addEventListener("sd:localechange",paint);win.addEventListener("sd:localeready",paint);paint();
    return notice;
  }
  function buildLocaleFlags(home) {
    var wrap=doc.createElement("div");wrap.className="sd-flags"+(home?" sd-flags--floating":"");
    var wide=doc.createElement("div");wide.className="sd-flags-wide";wide.setAttribute("role","group");
    var compact=doc.createElement("details");compact.className="sd-flags-compact";
    var summary=doc.createElement("summary");summary.className="sd-flag-trigger";
    var panel=doc.createElement("div");panel.className="sd-flags-panel";panel.setAttribute("role","group");
    var buttons=[];
    function option(code,full){
      var button=doc.createElement("button");button.type="button";button.className="sd-flag-choice";
      button.dataset.locale=code;button.lang=code;button.setAttribute("aria-label",localeNames[code]);button.title=localeNames[code];
      button.appendChild(flag(code));
      var name=doc.createElement("span");name.className=full?"sd-flag-name":"sd-flag-sr";name.textContent=localeNames[code];button.appendChild(name);
      button.addEventListener("click",function(){setLocale(code,true);if(full){compact.open=false;summary.focus();}});
      buttons.push(button);return button;
    }
    ["da","uk","en","pl"].forEach(function(code){wide.appendChild(option(code,false));panel.appendChild(option(code,true));});
    compact.append(summary,panel);wrap.append(wide,compact);
    function paint(){
      var label=chromeText[supportLocale].language;wide.lang=panel.lang=supportLocale;
      wide.setAttribute("aria-label",label);panel.setAttribute("aria-label",label);
      summary.lang=supportLocale;summary.setAttribute("aria-label",label+": "+localeNames[supportLocale]);summary.title=label+": "+localeNames[supportLocale];
      summary.replaceChildren(flag(supportLocale));
      var arrow=doc.createElement("span");arrow.className="sd-flag-arrow";arrow.setAttribute("aria-hidden","true");arrow.textContent="▾";summary.appendChild(arrow);
      buttons.forEach(function(button){button.setAttribute("aria-pressed",String(button.dataset.locale===supportLocale));});
    }
    compact.addEventListener("keydown",function(e){if(e.key==="Escape"&&compact.open){e.preventDefault();e.stopPropagation();compact.open=false;summary.focus();}});
    doc.addEventListener("pointerdown",function(e){if(compact.open&&!compact.contains(e.target))compact.open=false;});
    win.addEventListener("sd:localechange",paint);paint();return wrap;
  }
  // Language controls are native interactive controls, not gameplay shortcuts.
  // Stop keydown propagation without cancelling the native button/select action.
  // Escape and Tab remain available to the chooser's own navigation/focus logic.
  doc.addEventListener("keydown",function(e){
    if(e.key==="Escape"||e.key==="Tab")return;
    if(e.target&&e.target.closest&&e.target.closest(".sd-flags,.sd-locale-select"))e.stopImmediatePropagation();
  },true);
  var locale = { get:function(){return supportLocale;}, set:function(code){return setLocale(code,true);}, bindSelect:bindLocaleSelect, flagsAvailable:flagsAvailable, bindNotice:bindLocaleNotice, gameTitle:gameTitle, markReady:markLocaleReady, isReady:function(code){return localeReady(validLocale(code));} };
  win.addEventListener("storage",function(e){if(e.key===LOCALE_KEY||e.key===null)setLocale(lsGet(LOCALE_KEY),false);});
  win.addEventListener("pageshow",function(e){if(e.persisted){var stored=lsGet(LOCALE_KEY);if(stored!==null)setLocale(stored,false);}});
  var osDark = win.matchMedia ? win.matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  function applyTheme() {
    var t;
    try { t = win.localStorage.getItem(THEME_KEY); } catch (e) { return; }
    if (t === "dark" || t === "light") root.setAttribute("data-theme", t);
    else root.removeAttribute("data-theme");
  }
  function themeIsDark() {
    var c = root.getAttribute("data-theme");
    return c === "dark" || (c !== "light" && !!osDark.matches);
  }
  function notify(name) {
    try { win.dispatchEvent(new CustomEvent(name)); } catch (e) { /* old browser */ }
  }
  var theme = {
    isDark: themeIsDark,
    get: function () { return themeIsDark() ? "dark" : "light"; },
    set: function (mode) {
      if (mode !== "dark" && mode !== "light") return theme.get();
      root.setAttribute("data-theme", mode); lsSet(THEME_KEY, mode); notify("sd:themechange"); return mode;
    },
    toggle: function () { return theme.set(themeIsDark() ? "light" : "dark"); },
    bindButton: function (button) {
      function paintThemeButton() {
        var dark = themeIsDark();
        var label = dark ? "Skift til lys tilstand" : "Skift til mørk tilstand";
        button.textContent = dark ? "LYS" : "MØRK";
        if(supportLocale!=="da"){var copy=navText[supportLocale];label=dark?copy.toLight:copy.toDark;button.textContent=dark?copy.light:copy.dark;}
        button.lang=supportLocale;
        button.setAttribute("aria-label", label);
        button.title = label;
        button.toggleAttribute("data-sd-theme-dark", dark);
      }
      button.addEventListener("click", theme.toggle);
      win.addEventListener("sd:themechange", paintThemeButton);
      win.addEventListener("sd:localechange", paintThemeButton);
      paintThemeButton();
    }
  };
  function soundOn() { return lsGet(SOUND_KEY) !== "false"; }
  var sound = {
    isEnabled: soundOn,
    set: function (on) { lsSet(SOUND_KEY, on ? "true" : "false"); notify("sd:soundchange"); return !!on; },
    toggle: function () { return sound.set(!soundOn()); }
  };
  applyTheme();
  function syncTheme() { applyTheme(); notify("sd:themechange"); }
  win.addEventListener("storage", function (e) {
    // Clear/reset or a change from another page on the same origin.
    if (e.key === THEME_KEY || e.key === null) syncTheme();
    if (e.key === SOUND_KEY || e.key === null) notify("sd:soundchange");
  });
  win.addEventListener("pageshow", function (e) { if (e.persisted) syncTheme(); });
  if (osDark.addEventListener) osDark.addEventListener("change", function () { notify("sd:themechange"); });

  /* ------------------------------------------------------------ sprites */
  var PAL = { K: "#101010", W: "#FFFFFF", O: "#F94F37", Y: "#E1AD12", C: "#FFC25A", A: "#FD9E4F",
              B: "#8A4A1C", R: "#D7263D", T: "#EDB366", G: "#148A3C", L: "#2B3FD6", P: "#FFE9B0", S: "#8E8E8E",
              // shade ramps for the per-game icons (light = top-left, dark = bottom-right)
              E: "#8FD3FF", D: "#B52A14", N: "#1B2A9A", V: "#7B3FBF", U: "#A678E0", X: "#4B1F7E", M: "#A87500", F: "#D9D9D9", J: "#5E5E5E", Q: "#5B2E10" };
  var SPR = {
    // Pølle — the hot-dog mascot (brand chrome)
    polle: [
      "................................",
      ".......KKKKKKKKKKKKKKKKKK.......",
      ".....KKPPPPPPPPPPPPPPPPPPKK.....",
      "....KPPPTTTTTTTTTTTTTTTTTTPK....",
      "...KPPTTTTTTTTTTTTTTTTTTTTTTK...",
      "..KPPTTTTKKKKKKKKKKKKKKTTTTTAK..",
      "..KPTTTKKAAAAAAAAAAAAAAKKTTTTK..",
      ".KPPTTKAAAOOOOOOOOOOOOOODKTTTAK.",
      ".KPTTTKAOOOOOOOOOOOOOOOOOKTTTAK.",
      ".KPTTKAAOWWOOOOOOOOOOOOOODKTTAK.",
      ".KPTTKAOOWOOOOOOOOOOOOOOODKTTAK.",
      ".KPTTKAOOOWKOOOOOOOOWKOOODKTTAK.",
      ".KPTTKAOOOKKOOOOOOOOKKOOODKTTAK.",
      ".KPTTKAOOOKKOOOOOOOOKKOOODKTTAK.",
      ".KPTTKAOOOOOOOOOOOOOOOOOODKTTAK.",
      ".KPTTKAOOOOOOOOOOOOOOOOOODKTTAK.",
      ".KPTTKAOOOOOOOOOOOOOOOOOODKTTAK.",
      ".KPTTKAOAAOKOOOOOOOOKOOAADKTTAK.",
      ".KPTTKAOOOOOKOOOOOOKOOOOODKTTAK.",
      ".KPTTKAOOOOOOKKKKKKOOOOODDKTTAK.",
      ".KPTTTKOOOOOOORRRROOOOOODKTTTAK.",
      ".KPTTTKDOOOOOOOOOOOOOODDDKTTAAK.",
      "..KTTTTKKDDDDDDDDDDDDDDKKTTTAK..",
      "..KPTTTTTKKKKKKKKKKKKKKTTTTAAK..",
      "...KTTTTTTTTTTTTTTTTTTTTTTAAK...",
      "....KATTTTTTTTTTTTTTTTTTAAAK....",
      ".....KKAAAAAAAAAAAAAAAAAAKK.....",
      ".......KKKKKKKKKKKKKKKKKK.......",
      ".......KKKKKKK....KKKKKKK.......",
      "......KAAAAAADK..KAAAAAADK......",
      "......KDDDDDDDK..KDDDDDDDK......",
      ".......KKKKKKK....KKKKKKK......."],
    // Kanelsnegl — cinnamon roll
    snegl: [
      "................................",
      "............KKKKKKKK............",
      "..........KKPPPPPPPPKK..........",
      "........KKPPPPPPPPPPPPKK........",
      ".......KPPPPPPTTTTTTTTPPK.......",
      "......KPPPPPTTTTTTTTTTTTPK......",
      ".....KPPPPTTTTTTBBTTTTTTTTK.....",
      "....KPPPPTTTBBBBBBBBBTTTTTAK....",
      "...KPPPPTTTBBBTTTTTTBBBTTTTAK...",
      "...KPPPTTTBBTTTTTTTTTTBBTTTAK...",
      "..KPPPTTTBBTTTTTTTTTTTTBBTTTAK..",
      "..KPPPTTBBTTWWTBBBBTTTTTBTTTAK..",
      ".KPPPTTTBBTTTBBBTBBBTTTTBBTTAAK.",
      ".KPPPTTTBTTTTBTPPTTBBTTTTBTTAAK.",
      ".KPPBTTTBTTTBBPPPPTTBWTTTBTTAAK.",
      ".KPPTTTTBTTTBPPPPPPTBBTTTBBTAAK.",
      ".KPPBTTTBTTTBPPPPPPTTBTTTBBTAAK.",
      ".KPPBTTTBTTTTBPPPPTTTBTTTBBTAAK.",
      ".KPPTTTTBBTTTTBPPTTTBBTTTBBAAAK.",
      ".KPPTTTTTBBTTTTTTTTTBTTTTBTAAAK.",
      "..KPTBTTTBBWTTTTTTTBBTTTBBAAAK..",
      "..KPTTTTTTBBBTTTTBBWWTTTBBAAAK..",
      "...KPTBTTTTTBBBBBBBTTTTBBAAAK...",
      "...KPTTBTTTTTTTTTTTTTTBBAAAAK...",
      "....KPTTBTTTTTTTTTTTTBBAAAAK....",
      ".....KTTTBBTTTTTTTTBBBAAAAK.....",
      "......KATTTBBBBBBBBBBAAAAK......",
      ".......KAATTTTBBBBAAAAAAK.......",
      "........KKAAAAAAAAAAAAKK........",
      "..........KKAAAAAAAAKK..........",
      "............KKKKKKKK............",
      "................................"],
    // Mølle — windmill
    molle: [
      "..KWWWWK................KWWWFK..",
      "..KWWWWWK..............KWWWFFK..",
      "...KWWWSWK............KWWSFFK...",
      "....KWWWWWK..........KWWWFFK....",
      ".....KWWWSWK........KWWSFFK.....",
      "......KWWWWWK......KWWWFFK......",
      ".......KWWWSWK....KWWSFFK.......",
      "........KWWWWWK..KWWWFFK........",
      ".........KWWWSWKKWWSFFK.........",
      "..........KWWWKKKKWFFK..........",
      "...........KFKCCCMKFK...........",
      "............KKCYYMKK............",
      "...........KWKMMMMKWK...........",
      "..........KWWWKKKKWWWK..........",
      ".........KWWWSFKKWWSWWK.........",
      "........KWWWFFKAAKWWWWWK........",
      ".......KWWWSFKAOOOKWWSWWK.......",
      "......KWWWFFKAAEEODKWWWWWK......",
      ".....KWWWSFKAADELDDDKWWSWWK.....",
      "....KWWWFFKKAAOOOOODKKWWWWWK....",
      "...KWWWSFKKAAAOKKOODK.KWWSWWK...",
      "..KWWWFFK.KAAAKKKKODDK.KWWWWFK..",
      "..KWWFFK..KAADKKKKDDDK..KWWFFK..",
      "...KFFK...KAAOKQQKOODK...KFFK...",
      "....KK....KAAOKQQKOODK....KK....",
      ".........KDDDDKQQKDDDDK.........",
      ".........KDDDDKQQKDDDDK.........",
      "..........KKKKKKKKKKKK..........",
      "................................",
      "................................",
      "................................",
      "................................"],
    // Cykel — bicycle (coloured, readable on dark)
    cykel: [
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      ".........KKKKKKK.....KKKKKK.....",
      "........KTTTTTTQK...KFFFFFJK....",
      "........KTBBBBBQK..KKJJJJJJK....",
      "........KQQQQQQQKKKKFKKKKKK.....",
      ".........KKKKKKKAAAKFJJK........",
      "..........KDDRRDDDDRKJKK........",
      "......KKKKARRRKKKKKKRKRKKK......",
      "....KKEEEKARRDK...KARSRSKEKK....",
      "...KEEELLKARRRK..KADDKFSKLLEK...",
      "..KENNNNKADRRRDKKAADKKSSKNLLLK..",
      ".KENNKKKKADKKRDKKADDKKSSKKKLLLK.",
      "KENNK..KADDKKARKADDKKKSFK..KLLNK",
      "KENK.SSKRRKKKRRARDKK.KSFSKS.KLNK",
      "KENK..SKADRAASSSSKNK..KFSK..KENK",
      "KENKSSKADDRRRSFSSKNKSSKSSKSSKENK",
      "KENK..SKDRDDDSSSSENK..SKKS..KENK",
      "KELK.SS.KKKKKKKKKELK.SS..SS.KENK",
      "KELLK......KENNKKELLK......KENNK",
      ".KLLLKKKKKKENNK..KLLLKKKKKKENNK.",
      "..KLLLEEEEENNK....KLLLEEEEENNK..",
      "...KNLLLLNNNK......KNLLLLNNNK...",
      "....KKNNNNKK........KKNNNNKK....",
      "......KKKK............KKKK......",
      "................................",
      "................................"],
    // Stjerne — gold reward star
    stjerne: [
      "................................",
      "................................",
      "................................",
      "...............KK...............",
      "..............KCCK..............",
      "..............KCCK..............",
      "..............KCCK..............",
      ".............KCCCCK.............",
      ".............KCCCCK.............",
      "............KCCCCCCK............",
      "............KCCCCCCK............",
      "....KKKKKKKWWCCCCCCKKKKKKKKK....",
      "...KCCCCCCCWCCCCCCCYYYYYYYYYK...",
      "...KCCCCCCCCCCCCCCCYYYYYYYYMK...",
      "....KCCCCCCCCCCCCCYYYYYYMMMK....",
      ".....KCCCCCCCCCCCYYYYMMMMMK.....",
      "......KCCCCCCCCCYYMMMMMMMK......",
      ".......KCCCCCCYYMMMMMMMMK.......",
      "........KKCYYYYYMMMMMMKK........",
      ".........KYYYYYYMMMMMMK.........",
      ".........KYYYYYYMMMMMMK.........",
      "........KYYYYYYYMMMMMMMK........",
      "........KYYYYYYYMMMMMMMK........",
      "........KYYYYYYYMMMMMMMK........",
      "........KYYYYYKKKKMMMMMK........",
      ".......KYYYYKK....KKMMMMK.......",
      ".......KYYYK........KMMMK.......",
      ".......KYKK..........KKMK.......",
      "........K..............K........",
      "................................",
      "................................",
      "................................"],
    // Hjerte — heart / life
    hjerte: [
      ".......KKKKK........KKKKK.......",
      ".....KKOOOOOKKK..KKKOOOOOKK.....",
      "....KOOOOOOOOOOKKOOOOOOOOOOK....",
      "...KOOOOORRRRROOOOOOOORRRRRDK...",
      "..KOOOORRRRRRRRRROORRRRRRRRRDK..",
      "..KOOORRRRRRRRRRRRRRRRRRRRRRDK..",
      ".KOOORRRRRRRRRRRRRRRRRRRRRRRDDK.",
      ".KOOORRRRRRRRRRRRRRRRRRRRRRRDDK.",
      ".KOORRRRRWWARRRRRRRRRRRRRRRRDDK.",
      ".KOORRRRWRRRRRRRRRRRRRRRRRRRDDK.",
      ".KOORRRRWRRRRRRRRRRRRRRRRRRRDDK.",
      ".KOORRRRWRRRRRRRRRRRRRRRRRRRDDK.",
      ".KOORRRRRRRRRRRRRRRRRRRRRRRDDDK.",
      ".KOORRRRRRRRRRRRRRRRRRRRRRRDDDK.",
      "..KORRRRRRRRRRRRRRRRRRRRRRRDDK..",
      "..KORRRRRRRRRRRRRRRRRRRRRRDDDK..",
      "..KOORRRRRRRRRRRRRRRRRRRRRDDDK..",
      "...KORRRRRRRRRRRRRRRRRRRRDDDK...",
      "...KORRRRRRRRRRRRRRRRRRRDDDDK...",
      "....KORRRRRRRRRRRRRRRRRDDDDK....",
      ".....KRRRRRRRRRRRRRRRRDDDDK.....",
      "......KRRRRRRRRRRRRRRDDDDK......",
      ".......KRRRRRRRRRRRRDDDDK.......",
      "........KRRRRRRRRRRDDDDK........",
      ".........KDRRRRRRDDDDDK.........",
      "..........KDRRRRDDDDDK..........",
      "...........KKDDDDDDKK...........",
      ".............KDDDDK.............",
      "..............KKKK..............",
      "................................",
      "................................",
      "................................"],
    // Pokal — trophy
    pokal: [
      "................................",
      "................................",
      "........KKKKKKKKKKKKKKKK........",
      ".......KCCCCCCCCCCCCCCMMK.......",
      ".......KCCPCCCCCCCCCCCMMK.......",
      "....KKKKCCPPYYYYYYYYYYMMKKKK....",
      "...KCCCKCCPPYYYYYYYYYYMMKYCCK...",
      "..KCCMMKCCPPYYYYOYYYYYMMKYYYMK..",
      "..KCMMKKCCPPYYYOOOYYYYMMKKYYMK..",
      "..KCMK.KCCPPYYOOOOOYYYMMK.KYYK..",
      ".KCCMK.KCCPPYYYOOOYYYYMMK.KCMMK.",
      "..KYYK.KCCPPYYYOYOYYYMMMK.KCMK..",
      "..KCYYKKCCYYYYYYYYYYYMMMKKCCMK..",
      "..KCYYYCKCYYYYYYYYYYMMMKCCCMMK..",
      "...KMMMMKCYYYYYYYYYYMMMKMMMMK...",
      "....KKKKKKCYYYYYYYYMMMKKKKKK....",
      ".........KCYYYYYYYMMMMK.........",
      ".........KMMMMMMMMMMMK..........",
      "..........KKMMKKKKMMK...........",
      "............KKCCCMKK............",
      ".............KCYYMK.............",
      ".............KCYYMK.............",
      ".............KCYYMK.............",
      "..........KKKKKKKKKKKK..........",
      ".........KCCCCCCCCCCCMK.........",
      "........KKKKKKKKKKKKKKKK........",
      ".......KAAAAAAAAAAAAAAAAK.......",
      "......KAAOOOOPPPPPPOOOOODK......",
      "......KAOOOOOPPPPPPOOOOODK......",
      "......KDDDDDDDDDDDDDDDDDDK......",
      ".......KKKKKKKKKKKKKKKKKK.......",
      "................................"],
    // ---- one icon per game (16x16, or 32x32 for the detailed ones; 1px outline, light from top-left) ----
    modsat: [
      "................................",
      ".....................K..........",
      "....................KNK.........",
      "....................KENK........",
      "....................KELNK.......",
      "..KKKKKKKKKKKKKKKKKKKELLNK......",
      ".KEEEEEEEEEEEEEEEEEEELLLLNK.....",
      ".KELLLLLLLLLLLLLLLLLLLLLLLNK....",
      ".KELLLLLLLLLLLLLLLLLLLLLLLLNK...",
      ".KELLLLLLLLLLLLLLLLLLLLLLLNK....",
      ".KNNNNNNNNNNNNNNNNNNNLLLLNK.....",
      "..KKKKKKKKKKKKKKKKKKKELLNK......",
      "....................KELNK.......",
      "....................KENK........",
      "....................KNK.........",
      "..........K..........K..........",
      ".........KDK....................",
      "........KADK....................",
      ".......KAODK....................",
      "......KAOODKKKKKKKKKKKKKKKKKKK..",
      ".....KAOOOOAAAAAAAAAAAAAAAAAADK.",
      "....KAOOOOOOOOOOOOOOOOOOOOOOODK.",
      "...KDOOOOOOOOOOOOOOOOOOOOOOOODK.",
      "....KDOOOOOOOOOOOOOOOOOOOOOOODK.",
      ".....KDOOOODDDDDDDDDDDDDDDDDDDK.",
      "......KDOODKKKKKKKKKKKKKKKKKKK..",
      ".......KDODK....................",
      "........KDDK....................",
      ".........KDK....................",
      "..........K.....................",
      "................................",
      "................................"],
    kort: [
      "................................",
      "................................",
      "...............KKKKKKKKKKKK.....",
      "..............KAAAAAAAAAAADK....",
      ".............KAOOOOOOOOOOOODK...",
      "............KAOOOOOOOOOOOOOODK..",
      "............KAOOOOOOOOOOOOOODK..",
      "............KAOOOOOOOOOOOOOODK..",
      ".....KKKKKKKKKKKKKKKOOOOOOOODK..",
      "....KWWWWWWWWWWWWWWFKOOOOOOODK..",
      "...KWWWWWWWWWWWWWWWWFKOOOOOODK..",
      "...KWWWWWWWWWWWWWWWWFKOOOOOODK..",
      "...KWWLLWLLWLLWWWWWWFKOOOOOODK..",
      "...KWWLLWLLWLLWWWWWWFKOOOOOODK..",
      "...KWWLLWLLWLLLLWWWWFKOOOOOODK..",
      "...KWWLLWLLWLLWLWWWWFKOOOOOODK..",
      "...KWWWLLLWWLLWLWLLWFKOOOOOODK..",
      "...KWWWWLWWWLLLLWLLWFKOOOOOODK..",
      "...KWWWWWWWWWWWWWWWWFKOOOOOODK..",
      "...KWWWWWWWWWWWWWWWWFKOOOOOODK..",
      "...KWWWSSSSSSSSSSSWWFKOOOOODK...",
      "...KWWWSSSSSSSSSSSWWFKDDDDDK....",
      "...KWWWWWWWWWWWWWWWWFKKKKKK.....",
      "...KWWWSSSSSSSSWWWWWFK..........",
      "...KWWWSSSSSSSSWWWWWFK..........",
      "...KWWWWWWWWWWWWWWWWFK..........",
      "...KWWWWWWWWWWWWWWWWFK..........",
      "...KFWWWWWWWWWWWWWWWFK..........",
      "....KFFFFFFFFFFFFFFFK...........",
      ".....KKKKKKKKKKKKKKK............",
      "................................",
      "................................"],
    tryllestav: [
      "................................",
      ".......................K........",
      ".......K..............KMK.......",
      "......KYK............KCYMK......",
      ".....KYYYK.......KKKKKCYMKKKKK..",
      "....KYYCYYK.....KMCCCCYYYCCCCMK.",
      "...KYYCWCYYK.....KMYYYWWYYYYMK..",
      "....KYYCYYK.......KMYYWYYYYMK...",
      ".....KYYYK.........KCYYYYYMK....",
      "......KYK..........KCYYMYYMK....",
      ".......K..........KCYYMKMYYMK...",
      "..................KCMMK.KMMMK...",
      "....K............KMMKK...KKMMK..",
      "...KYK............KKK......KK...",
      "..KYCYK..........KWWFK..........",
      ".KYCWCYK........KWWFK...........",
      "..KYCYK........KVXXK............",
      "...KYK........KUUVK.............",
      "....K........KUUVK..............",
      "............KVXXK.........K.....",
      "...........KVXXK.........KYK....",
      "..........KUUVK.........KYYYK...",
      ".........KUUVK.........KYYCYYK..",
      "........KVXXK.........KYYCWCYYK.",
      ".......KVXXK...........KYYCYYK..",
      "......KUUVK.............KYYYK...",
      ".....KCYMK...............KYK....",
      "....KCYMK.................K.....",
      "...KCYMK........................",
      "....KKK.........................",
      "................................",
      "................................"],
    pin: [
      "................W...............",
      "...............WKW..............",
      "..............WKKKW.............",
      ".............WKKKKKW............",
      "..............WKKKW.............",
      "..............WKKKW.............",
      "...............WWW..............",
      "..............KKKKK.............",
      "............KKAAAADKK...........",
      "...........KAAOOOOOADK..........",
      "..........KAOOOOOOOOODK.........",
      "....W.....KAOOWWWOOOODK....W....",
      "...WKWW...KAOWWWWWOOODK..WWKW...",
      "..WKKKKW..KAOWWWWWOOODK.WKKKKW..",
      ".WKKKKKW..KDOWWWWFOOODK.WKKKKKW.",
      "..WKKKKW...KAOWWFOOODK..WKKKKW..",
      "...WKWW....KDOOOOOOODK...WWKW...",
      "....W.......KAOOOOODK......W....",
      "............KDOOOOODK...........",
      ".............KAOOODK............",
      ".............KDOOODK............",
      "..............KAODK.............",
      "..............KDODK.............",
      "...............KDK..............",
      "................K...............",
      "...........SSSSWWWSSSS..........",
      "..........SSSSWKKKWSSSS.........",
      "...........SSSWKKKWSSS..........",
      ".............WKKKKKW............",
      "..............WKKKW.............",
      "...............WKW..............",
      "................W..............."],
    snak: [
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      ".........KKKKKKKKKKKKKK.........",
      "........KWWWWWWWWWWWWWFK........",
      ".......KWWWWWWWWWWWWWWWFK.......",
      ".KK...KWWWWWWWWWWWWWWWWWFK...KK.",
      "KMMK..KWWWWWWWWWWWWWWWWWFK..KCMK",
      ".KMMK.KWWWWWWWWWWWWWWWWWFK.KMMK.",
      "..KK..KWWWWWWWWWWWWWWWWWFK..KK..",
      "......KWWWLLLWWLLLWWLLLWFK......",
      "......KWWWLLLWWLLLWWLLLWFK......",
      "......KWWWNNNWWNNNWWNNNWFK......",
      "..KK..KWWWWWWWWWWWWWWWWWFK..KK..",
      ".KCMK.KWWWWWWWWWWWWWWWWWFK.KMMK.",
      "KMMK..KWWWWWWWWWWWWWWWWWFK..KMMK",
      ".KK...KFWWWWWWWWWWWWWWWWFK...KK.",
      ".......KFWWWWWWWWWWWWWWFK.......",
      "........KFWWWWWFFFFFFFFK........",
      ".........KWWWWFKKKKKKKK.........",
      ".........KWWWFK.................",
      ".........KWWFK..................",
      ".........KWFK...................",
      ".........KFK....................",
      "..........K.....................",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................"],
    terning: [
      "................................",
      "................................",
      ".....KKKKKKKKKKK........KK......",
      "....KWWWWWWWWWWFK......KCMK.....",
      "...KWWWWWWWWWWWWFK....KMMK......",
      "...KWWWWWWWWWWWWFK.....KK...KK..",
      "...KWWWWWWWWWWWWFK.........KCMK.",
      "...KWWWWWWWWWWWWFK........KMMK..",
      "...KWWLLLWWLLLLWFK.........KK...",
      "...KWLLWLLWLLWLLFK..............",
      "...KWLLLLLWLLWLLFK..............",
      "...KWLLWWWWLLWLLFKKKKKKKKKKK....",
      "...KWWLLLLWLLWLLKWWWWWWWWWWFK...",
      "...KWWWWWWWWWWWKWWWWWWWWWWWWFK..",
      "...KWWWWWWWWWWWKWWWWWWWWWWWWFK..",
      "...KWWWWWWWWWWWKWWWWWWWWWWWWFK..",
      "...KWWWWWWWWWWWKWWWWWWWWWWWWFK..",
      "...KFWWWWWWWWWWKWWWWWWWWRRWWFK..",
      "....KFFFFFFFFFFKWWRRRWWRRRRWFK..",
      ".KK..KKKKKKKKKKKWRRWRRWWRRWWFK..",
      "KCMK...........KWRRRRRWWRRWWFK..",
      "MMK............KWRRWWWWWRRWWFK..",
      "KK.............KWWRRRRWWRRRWFK..",
      "...............KWWWWWWWWWWWWFK..",
      "KK.............KWWWWWWWWWWWWFK..",
      "MMK............KWWWWWWWWWWWWFK..",
      "KMMK...........KFWWWWWWWWWWWFK..",
      ".KK.............KFFFFFFFFFFFK...",
      ".................KKKKKKKKKKK....",
      "................................",
      "................................",
      "................................"],
    slik: [
      "................................",
      "...............KK...............",
      "..............KCMK..............",
      ".........KK...KCMK...KK.........",
      "........KMMK..KCMK..KCMK........",
      ".........KMMK.KMMK.KCMK.........",
      "..........KMMK.KK.KMMK..........",
      "...........KK......KK...........",
      ".......KKKK..........KKKK.......",
      "......KEEENK........KAAADK......",
      "......KELLNK........KAOODK......",
      "....KKKELLNKKK....KKKAOODKKKK...",
      "...KEEELLLLEENK..KAAAOOOOAAADK..",
      "...KELLLLLLLLNK..KAOOOOOOOOODK..",
      ".KKKELLLLLLLNNKKKKAOOOOOOOOODKK.",
      "KEEELLLLLLLNKKAAAAOOOOOOOOOOOADK",
      "KELLLLLLLLLNKKAOOOOOOOOOOOOOOODK",
      "KELLLLLLLLLNKKAOOOOOOOOOOOOOOODK",
      "KELLLLLLLLLNKKAOOOOOOOOOOOOOOODK",
      "KNNNLLLLLLLNKKDDDDOOOOOOOOOOODDK",
      ".KKKELLLLLLLENKKKKAOOOOOOOOODKK.",
      "...KELLLLLLLLNK..KAOOOOOOOOODK..",
      "...KNNNLLLLNNNK..KDDDOOOODDDDK..",
      "....KKKELLNKKK....KKKAOODKKKK...",
      "......KELLNK........KAOODK......",
      "......KNNNNK........KDDDDK......",
      ".......KKKK..........KKKK.......",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................"],
    lup: [
      "................................",
      "................................",
      "................................",
      "...........................KK...",
      "..........................KCMK..",
      "...............KK........KCMK...",
      "............KKKCMKKK....KMMK....",
      "...........KCCCYYCCMK....KK.....",
      "..........KCYMMMMMMYMK..........",
      ".........KCYWWKKKKKMYMK.........",
      "..KKKKKKKCYWKEEEEEEKMYMKKKKKKK..",
      ".KWWWWWWKCMWEEEEEEEEKCMKWWWWWFK.",
      "KWWWWWWWKCMKEEEEEEEEKCMKWWWWWWFK",
      "KWWLLLLKCYMKSSSSSSSSKCYMKGGGGWFK",
      "KWWLLLLKMYMKSSSSSSSSKCYMKGGGGWFK",
      "KWWLLLLLKCMKEEEEEEEEKCMKGGGGGWFK",
      "KWWWWWWWKCMKEEEEEEEEKCMKWWWWWWFK",
      "KFWWWWWWKMYMKEEEEEEKCYMKWWWWWWFK",
      ".KFFFFFFFKMYMKKKKKKCYMKFFFFFFFK.",
      "..KKKKKKK.KMYCCCCCCYMK.KKKKKKK..",
      "...........KMMMYYMMMKMK.........",
      "............KKKMMKKKCYMK........",
      "...............KK...KTBQK.......",
      "......KK.............KTBQK......",
      ".....KCMK.............KTBQK.....",
      "....KCMK...............KTBQK....",
      "...KMMK.................KTBQK...",
      "....KK...................KTBQK..",
      "..........................KKK...",
      "................................",
      "................................",
      "................................"],
    net: [
      "................................",
      "................................",
      "...............KK...............",
      "..............KCMK..............",
      ".........KK...KCMK...KK.........",
      "........KMMK..KCMK..KCMK........",
      ".........KMMK.KMMK.KCMK.........",
      "..........KMMK.KK.KMMK..........",
      "...........KK......KK...........",
      "................................",
      "................................",
      "..KKKKKKKKKKKK....KKKKKKKKKKKK..",
      ".KEEEEEEEEEEENK..KOOOOOOOOOOODK.",
      "KELLLLLLLLLLKKKKKKKKRRRRRRRRRRDK",
      "KELLLLLLLLLKCCCCCCCMKRRRRRRRRRDK",
      "KELLNNNNNNKCYYMMMMYYMKDDDDDDRRDK",
      "KELLNNNNNKCYYMKKKKMYYMKDDDDDRRDK",
      "KELLLLLLLKCYMKNKKOKCYMKRRRRRRRDK",
      "KELLLLLLLKCYMKNKKOKCYMKRRRRRRRDK",
      "KELLNNNNNKMYYMKKKKCYYMKDDDDDRRDK",
      "KELLNNNNNNKMYYCCCCYYMKDDDDDDRRDK",
      "KELLLLLLLLLKMMMMMMMMKRRRRRRRRRDK",
      "KNLLLLLLLLLLKKKKKKKKRRRRRRRRRRDK",
      ".KNNNNNNNNNNNNK..KDDDDDDDDDDDDK.",
      "..KKKKKKKKKKKK....KKKKKKKKKKKK..",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      "................................"],
    kiste: [
      "................................",
      "................................",
      "................................",
      "................................",
      ".....KKKKKKKKKKKKKK.............",
      "....KTTTTTTTTTTTTTQK............",
      "...KCMBBBBBBBBBBBBCMK...........",
      "..KTCMBBBBBBBBBBBBCMQK..........",
      ".KTBCMBBBKKKKKKKBBCMBQK.........",
      ".KTBCMBBKCCCCCCCKBCMBQK.........",
      ".KTBCMBBKCCCCCCCKBCMBQK.........",
      ".KTBCMBBKCCKKKCCKBCMBQK.........",
      ".KTCCMCCKCCKKKCCKCCMMQK.........",
      ".KTMCMMMKCCCKCCCKMCMMQK.........",
      ".KTBCMBBKCCCKCCCKBCMBQK.........",
      ".KTBCMBBKCCCCCCCKBCMBQK.........",
      ".KTBCMBBKCCCCCCCKBCMBQK.........",
      ".KTBCMBBKCCCCCCCKBCMBQK.........",
      ".KTBCMBBBKKKKKKKBKKKKKKKKKKK....",
      ".KTBCMBBBBBBBBBBKWWWWWODWWWTK...",
      ".KQBCMBBBBBBBBBKWPPPPPODPPPPTK..",
      "..KQCMBBBBBBBBKWTTTPPPODPPPPPTK.",
      "...KMMBBBBBBBBKWTKTPPPODPPPPPTK.",
      "....KQQQQQQQQQKWTTTPPPODPPPPPTK.",
      ".....KKKKKKKKKKTPPPPPPODPPPPPTK.",
      "...............KTPPPPPODPPPPTK..",
      "................KTTTTTKKTTTTK...",
      ".................KKKKKRRKKKK....",
      "....................KRKKRK......",
      ".....................K..K.......",
      "................................",
      "................................"],
    tandhjul: [
      "................................",
      "..........KKKKKKK...............",
      ".........KFFFFFFJK..............",
      ".....KKKKKFSSSSSJKKKKK..........",
      "....KFFFJKFSSSSSJKFFFJK.........",
      "...KFSSSJKFSSSSSJKFSSSJK........",
      "...KFSSSSFSSSSSSSFSSSSJK........",
      "...KFSSSSSSSKKSSSSSSSSJK........",
      "...KJJSSSSKKFFKKSSSSSJJK........",
      "..KKKKFSSKFFFFFFKSSSJKKKK.......",
      ".KFFFFSSKFFFFFJFFKSSSFFFJK......",
      ".KFSSSSSKFFSKKSJFKSSSSSSJK......",
      ".KFSSSSKFFFKKKKJFFKSSSSSJK......",
      ".KFSSSSKFFFKKKKJFFKKKKKKKKKKK...",
      ".KFSSSSSKFJSKKSJFKKWWWWWWWWWFK..",
      ".KFSSSSSKFFJJJJFFKWWWWWWWWWWWFK.",
      ".KJJJJSSSKFFFFFFKKWWWWWWWWWWWFK.",
      "..KKKKFSSSKKFFKKSKWWWWWWWWWWWFK.",
      "...KFFSSSSSSKKSSSKWWWWLLLWWWWFK.",
      "...KFSSSSSSSSSSSSKWWWLLWLLWWWFK.",
      "...KFSSSSJSSSSSSSKWWLLWWWLLWWFK.",
      "...KJSSSJKFSSSSSJKWWLLWWWLLWWFK.",
      "....KJJJJKFSSSSSJKWWLLLLLLLWWFK.",
      ".....KKKKKFSSSSSJKWWLLWWWLLWWFK.",
      ".........KJJJJJJJKWWLLWWWLLWWFK.",
      "..........KKKKKKKKWWWWWWWWWWWFK.",
      ".................KWWWWWWWWWWWFK.",
      ".................KFWWWWWWWWWWFK.",
      "..................KFFFFFFFFFFK..",
      "...................KKKKKKKKKK...",
      "................................",
      "................................"],
    ur: [
      "................................",
      "................................",
      "................................",
      "...KKKKKKKKKKKKK..........K.....",
      "..KWWWWWWWWWWWWFK........KYK....",
      ".KWWWWWWWWWWWWWWFK......KYYYK...",
      ".KWWWWWWWWWWWWWWFK.....KYYCYYK..",
      ".KWWWKKKKKKKKKWWFK....KYYCWCYYK.",
      ".KWWWKKKKKKKKKWWFK.....KYYCYYK..",
      ".KWWWWWWWWWWWWWWFK......KYYYK...",
      ".KWWWKKKKKKWWWKKFK.......KYK....",
      ".KWWWWWWWWWWKKODKK........K.....",
      ".KFWWWWWWWWKOODDODK.............",
      "..KFFFFFFFFKODKKDDKK............",
      "...KKKKKKKKODKKKKKODKK..........",
      "..........KDDK.KOODDODK.........",
      "...........KODKKODKKDDK.........",
      "...........KDDKODKKKKODKKKKKK...",
      ".......K....KKKDDKWWKODKWWWWFK..",
      "......KYK.....KKODKKODKWWWWWWFK.",
      ".....KYYYK....KKDDOODDKWWWWWWFK.",
      "....KYYCYYK...KWKKDDKKKKKKKWWFK.",
      "...KYYCWCYYK..KWWWKKKKKKKKKWWFK.",
      "....KYYCYYK...KWWWWWWWWWWWWWWFK.",
      ".....KYYYK....KWWWKKKKKKWWWWWFK.",
      "......KYK.....KWWWWWWWWWWWWWWFK.",
      ".......K......KFWWWWWWWWWWWWWFK.",
      "...............KFFFFFFFFFFFFFK..",
      "................KKKKKKKKKKKKK...",
      "................................",
      "................................",
      "................................"],
    // Vagt-hat — grey bowler hat (for reading / "fejl" screens)
    hat: [
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      "............KKKKKKKK............",
      "...........WWFFFFFFFK...........",
      "..........WFFFFFFFFFFK..........",
      ".........KWFFFSSSSSSSSK.........",
      "........KFWFFSSSSSSSSSJK........",
      ".......KFFFFSSSSSSSSSSSJK.......",
      ".......KFFFSSSSSSSSSSSSJK.......",
      "......KFFFSSSSSSSSSSSSSJJK......",
      "......KFFFSSSSSSSSSSSSSSJK......",
      "......KFFSSSSSSSSSSSSSSSJK......",
      ".....KFFFSSSSSSSSSSSSSSSJJK.....",
      ".....KKKKKKKKKKKKKKKKKKKKKK.....",
      ".....KOOOOOOOOOOOOOOOOOOODK.....",
      ".....KORRRRRRRRRRRRRRRRRRDK.....",
      ".....KORKKKKKKKKKKKKKKKKRDK.....",
      "....KKKKRRRRRRRRRRRRRRRRKKKK....",
      "..KKFKDDDDDDDDDDDDDDDDDDDDKFKK..",
      ".KFFFFFFFFFFFFFFFFFFFFFFFFFFFFK.",
      "KFFSSSSSSSSSSSSSSSSSSSSSSSSSSJJK",
      ".KJSSSSSSSSSSSSSSSSSSSSSSSSJJJK.",
      "..KKJJJSSSSSSSSSSSSSSSSJJJJJKK..",
      "....KKKKJJJJJJJJJJJJJJJJKKKK....",
      "........KKKKKKKKKKKKKKKK........",
      "................................",
      "................................",
      "................................",
      "................................"],
    // Pronomenmysteriet — speech bubble with a question mark and a person
    bog: [
      "................................",
      "................................",
      "....KKKKKKKKKKKKKK..............",
      "...KWWWWWWWWWWWWWFK.............",
      "..KWWWWWWWWWWWWWWWFK............",
      ".KWWWWWWWWWWWWWWWWWFK...........",
      ".KWWWWWWWRRRRWWWWWWFK...........",
      ".KWWWWWWRRRRRRWWWWWFK...........",
      ".KWWWWWRRRWWRRRWWWWFK...........",
      ".KWWWWWWWWWWRRRWWWWFK...........",
      ".KWWWWWWWWWRRRWWWWWFK...........",
      ".KWWWWWWWWRRRWWWWWWFK...........",
      ".KWWWWWWWWRRWWWWWWWFK...........",
      ".KWWWWWWWWWWWWWWWWWFK...........",
      ".KWWWWWWWWRRWWWWWWWFK...........",
      ".KWWWWWWWWRRWWWWWWWFK..KK.......",
      ".KWWWWWWWWWWWWWWWWWFKKKENKK.....",
      ".KFWWWWWWWWWWWWWWWWFKEELLENK....",
      "..KFWWWWWWWWWWWWWWFKKELLLLNK....",
      "...KFFFFFFFFFWWWWFKKELLLLLLNK...",
      "....KKKKKKKKKFWWFK.KNLLLLLLNK...",
      ".............KFWFK..KELLLLNK....",
      "..............KFFK..KNNLLNNK....",
      "...............KFK...KKNNKK.....",
      "................K...KKKKKKKK....",
      "..................KKEEEEEEENKK..",
      ".................KEELLLLLLLLENK.",
      "................KELLLLLLLLLLLLNK",
      "................KELLLLLLLLLLLLNK",
      "................KELLLLLLLLLLLLNK",
      "................KNNNNNNNNNNNNNNK",
      ".................KKKKKKKKKKKKKK."],
    // Tidsmaskinen — gold star with eyes (card icon; the small reward star stays "stjerne")
    tidsstjerne: [
      "................................",
      "................................",
      "...............KK...............",
      "..............KYMK..............",
      "..............KYMK..............",
      ".............KPWYMK.............",
      ".............KPWYMK.............",
      "............KPWCCYMK............",
      "............KPCCCYMK............",
      "...........KPCCCCCYMK...........",
      "........KKKKPCCCCCYMKKKK........",
      ".KKKKKKKPPPPCCCCCCCCPPYMKKKKKKK.",
      "KMYPPPPPCCCCCCCCCCCCCCCCPPPPPYMK",
      ".KMYCWWWCCCCCCCCCCCCCCCCCCCCYMK.",
      "..KMYYCCCCCCKKCCCCKKCCCCCCYYMK..",
      "...KMMYCCCCCKKCCCCKKCCCCCYMMK...",
      "....KKMYCCCCKKCCCCKKCCCCYMKK....",
      "......KMYCCCKKCCCCKKCCCYMK......",
      ".......KMCCCKKCCCCKKCCYMK.......",
      "........KPCCCCCCCCCCCYMK........",
      "........KPCCCCCCCCCCCYMK........",
      ".......KPCWCCCCCCCCCCCYMK.......",
      ".......KPCWCCCCCCCCCCCYMK.......",
      ".......KPCCCCCCYYCCCCCYMK.......",
      ".......KPCCCCYYMMYYCCCYMK.......",
      ".......KPCCYYMMKKMMYYCYMK.......",
      "......KPCYYMMKK..KKMMYYYMK......",
      "......KYYMMKK......KKMMYMK......",
      "......KMMKK..........KKMMK......",
      ".......KK..............KK.......",
      "................................",
      "................................"],
    // ---- generic family, 32x32 shaded (polle ... vend) ----
    // Dannebrog — Danish flag
    flag: [
      "................................",
      "................................",
      "................................",
      "................................",
      "................................",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      ".KOOOOOOOWWWWOOOOOOOOOOOOOOOODK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KWWWWWWWWWWWWWWWWWWWWWWWWWWWWK.",
      ".KWWWWWWWWWWWWWWWWWWWWWWWWWWWWK.",
      ".KWWWWWWWWWWWWWWWWWWWWWWWWWWWWK.",
      ".KWFFFFFFWWWWFFFFFFFFFFFFFFFFFK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KORRRRRRWWWFRRRRRRRRRRRRRRRRDK.",
      ".KDDDDDDDWWWFDDDDDDDDDDDDDDDDDK.",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      "................................",
      "................................",
      "................................",
      "................................"],
    // Stopur — stopwatch: speed / timed modes
    stopur: [
      "................................",
      "............KKKKKKKK............",
      "...........KFFFFFFFJK...........",
      "...........KFSSSSSSJK....KKK....",
      "...........KJJJJJJJJK...KFFJK...",
      "...........KKKKKKKKKK..KFFSJK...",
      ".........KKEEEEEEEEEEKKFFSJJK...",
      "........KEEEEEEEEEEEEEEKSJJK....",
      ".......KEEEEELLLLLLLLLLEKJK.....",
      "......KEEEELLKKKKKKLLLLLLK......",
      ".....KEEEELKKJWKKRRKKLLLLLK.....",
      "....KEEEEKKJWWWKKRRRRKKLLLNK....",
      "...KEEEELKWWWWWKKRRRRRKLLLNNK...",
      "...KEEELKJWWWWWKKRRRRRRKLLLNK...",
      "...KEELKJWWWWWWKKRRRRRRWKLLNK...",
      "..KEEELKWWWWWWWKKRRRRRRRKLLNNK..",
      "..KEEELKWWWWWWWKKRRRRRRRKLLNNK..",
      "..KEELKJWWWWWWWWKRRRRRRRWKLNNK..",
      "..KEELKKWWWWWWKKKKRRRRRRKKLNNK..",
      "..KEELKKWWWWWWWKKWRRRRRRKKLNNK..",
      "..KEELLKWWWWWWWWWWWRRRRRKLNNNK..",
      "..KEELLKWWWWWWWWWWWWWRRRKLNNNK..",
      "...KELLKWWWWWWWWWWWWWWWFKLNNK...",
      "...KELLLKWWWWWWWWWWWWWFKLNNNK...",
      "...KEELLLKWWWWWWWWWWWWKLNNNNK...",
      "....KELLLKKWWWWWWWWWFKKNNNNK....",
      ".....KLLLLLKKWWWWWFKKLNNNNK.....",
      "......KLLLLLLKKKKKKLLNNNNK......",
      ".......KNLLLLLLLLLLNNNNNK.......",
      "........KNNNNNNNNNNNNNNK........",
      ".........KKNNNNNNNNNNKK.........",
      "...........KKKKKKKKKK..........."],
    // Bland — two crossing arrows: mixed / shuffled modes
    bland: [
      "................................",
      "................................",
      "................................",
      "................................",
      "...K............................",
      "..KAKK..............KKKKKKK.....",
      ".KAAOAK..........KKKEEEEEENK....",
      ".KAOOOOK........KEEEELLLLNNK....",
      "..KOOOOOK........KLLLLLLLNK.....",
      "...KOOOOOK........KLLLLLLNK.....",
      "....KOOOOOKK.....KKELLLLNNK.....",
      ".....KDOOOOAK...KEEELLLLNK......",
      "......KKOOOOOK.KEELNNLLLNK......",
      "........KOOOOOKEELNNKKLNNK......",
      ".........KOOKKEELNNK..KNK.......",
      "..........KKEEELNNK....K........",
      "..........KEELNNNKK....K........",
      ".........KEELNNKKOOK..KAK.......",
      "........KEELNNKOOOOOKKAADK......",
      "......KKEELNNK.KOOOOOAAODK......",
      ".....KEEENNNK...KDOOOOOOOK......",
      "....KEELNNKK.....KKOOOOOODK.....",
      "...KEELNNK........KAOOOOODK.....",
      "..KEELNNK........KAAOOOOOOK.....",
      ".KEELNNK........KDDOOOOOOODK....",
      ".KENNNK..........KKKDDDDDDDK....",
      "..KNKK..............KKKKKKK.....",
      "...K............................",
      "................................",
      "................................",
      "................................",
      "................................"],
    // Statistik — bar chart: progress / stats
    statistik: [
      "................................",
      "................................",
      "................................",
      "......................KKKKK.....",
      ".....................KWWAADK....",
      ".....................KAOOODK....",
      ".....................KAOOODK....",
      ".....................KAOOODK....",
      "................KKKKKKAOOODK....",
      "...............KCCCCMKAOOODK....",
      "...............KCYYYMKAOOODK....",
      "...............KCYYYMKAOOODK....",
      "...............KCYYYMKAOOODK....",
      "..........KKKKKKCYYYMKAOOODK....",
      ".........KWCCCCKCYYYMKAOOODK....",
      ".........KCGGGGKCYYYMKAOOODK....",
      ".........KCGGGGKCYYYMKAOOODK....",
      ".........KCGGGGKCYYYMKAOOODK....",
      "....KKKKKKCGGGGKCYYYMKAOOODK....",
      "...KWEEENKCGGGGKCYYYMKAOOODK....",
      "...KELLLNKCGGGGKCYYYMKAOOODK....",
      "...KELLLNKCGGGGKCYYYMKAOOODK....",
      "...KELLLNKCGGGGKCYYYMKAOOODK....",
      "...KELLLNKCGGGGKCYYYMKAOOODK....",
      "...KELLLNKCGGGGKCYYYMKAOOODK....",
      "...KELLLNKCGGGGKCYYYMKAOOODK....",
      "..KKNNNNNKCGGGGKMMMMMKDDDDDKKK..",
      ".KFFKKKKKFKKKKKFKKKKKFKKKKKFFJK.",
      ".KFSSSSSSSSSSSSSSSSSSSSSSSSSSJK.",
      ".KJJJJJJJJJJJJJJJJJJJJJJJJJJJJK.",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      "................................"],
    // Vend — card with a turn arrow: flip / memory modes
    vend: [
      "................................",
      "................................",
      "........KKKKKKKKKKKKKK..........",
      ".......KEEEEEEEEEEEEENK.........",
      ".......KELLLLLLLLLLLLNK.........",
      ".......KELLLLLLLLLLLLNK.........",
      ".......KELLLELELELELLNK.........",
      ".......KELLLLLLLLLLLLNK.........",
      ".......KELLELELELELELNK.........",
      ".......KELLLLLWWLLLLLNK.........",
      ".......KELLLELWWELELLNK.........",
      ".......KELLLLLWWLLLLLNK.........",
      ".......KELLELEWWLELELNK.........",
      ".......KELLLLLLLLLLLLNK.........",
      ".......KELLLELELELELLNK.KK......",
      ".......KELLLLLLLLLLLLNKKADK.....",
      ".......KELLELELELELELNKKAOK.....",
      ".......KELLLLLLLLLLLLNKAAODK....",
      ".......KNNNNNNNNNNNNNNKAOOOK....",
      ".....KKKKKKKKKKKKKKKKKAAODDDK...",
      "....KAAADK...........KAOODKK....",
      "....KAOODK...........KAODDK.....",
      ".....KOOOK...........KAODK......",
      ".....KAOOOK.........KAADDK......",
      "......KOOOOK.......KAAODK.......",
      "......KAOOOOKKKKKKKAAODDK.......",
      ".......KOOOOOAAAAAAAODDK........",
      "........KDOOOOOOOOODDDK.........",
      ".........KKDOOOOODDDKK..........",
      "...........KKDDDDDKK............",
      ".............KKKKK..............",
      "................................"]
  };

  function spriteSVG(name, scale, label) {
    var g = SPR[name]; if (!g) return "";
    scale = scale || 4;
    var h = g.length, w = g[0].length, out = "", y, x, c, run, start;
    if (w >= 32) scale = Math.max(1, Math.round(scale / 2));   // 32px icons keep the footprint of 16px sprites
    for (y = 0; y < h; y++) {
      x = 0;
      while (x < w) {
        c = g[y].charAt(x);
        if (c === "." || !PAL[c]) { x++; continue; }
        start = x; run = c;
        while (x < w && g[y].charAt(x) === run) x++;
        out += '<rect x="' + start + '" y="' + y + '" width="' + (x - start) + '" height="1" fill="' + PAL[c] + '"/>';
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="' + w * scale + '" height="' + h * scale + '" shape-rendering="crispEdges"' +
      (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true" focusable="false"') + ">" + out + "</svg>";
  }
  function sprite(name, opts) {
    opts = opts || {};
    var s = doc.createElement("span");
    s.className = "sd-sprite" + (opts.cls ? " " + opts.cls : "");
    s.innerHTML = spriteSVG(name, opts.scale, opts.label);
    return s;
  }
  // <span data-sd-sprite="polle" data-scale="6" class="sd-bob"></span>
  function hydrateSprites(scope) {
    var els = (scope || doc).querySelectorAll("[data-sd-sprite]:not([data-sd-done])");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      e.classList.add("sd-sprite");
      e.innerHTML = spriteSVG(e.getAttribute("data-sd-sprite"), parseInt(e.getAttribute("data-scale"), 10) || 4, e.getAttribute("data-label"));
      e.setAttribute("data-sd-done", "1");
    }
  }

  /* ---------------------------------------------------------- preloader */
  var pre = null, preState = { start: Date.now(), full: false, target: 0, shown: 0, done: false, holds: [], note: "", failed: 0 };
  var SEEN = "sd:intro-seen";
  function buildPre() {
    var full = !store(true, SEEN) && !reduced();
    var quick = !full;
    preState.full = full;
    pre = doc.createElement("div");
    pre.className = "sd-pre" + (quick ? " is-quick" : "");
    pre.setAttribute("role", "status");
    pre.setAttribute("aria-live", "polite");
    pre.setAttribute("aria-label", "Indlæser Sjovt Dansk");
    var h = "";
    if (full && !reduced()) {
      var rows = Math.max(4, Math.ceil((win.innerHeight || 800) / ((win.innerWidth || 1200) * 0.094 * 1.5)) + 1);
      h += '<div class="sd-pre-rows" aria-hidden="true">';
      for (var r = 0; r < rows; r++) h += '<div class="sd-pre-row"><span>SJOVT DANSK SJOVT DANSK SJOVT DANSK SJOVT DANSK&nbsp;</span></div>';
      h += "</div>";
    }
    h += '<div class="sd-pre-mini" aria-hidden="true">' + '<span class="sd-sprite ' + (reduced() ? "" : "sd-hop") + '">' + spriteSVG("polle", 6) + "</span></div>";
    h += '<div class="sd-pre-card"><span class="sd-sprite ' + (reduced() ? "" : "sd-hop") + '" aria-hidden="true">' + spriteSVG("polle", 6) + "</span>" +
      '<div class="sd-pre-title">SJOVT <b>DANSK</b></div>' +
      '<div class="sd-pre-bar" aria-hidden="true">' + new Array(13).join("<i></i>") + "</div>" +
      '<div class="sd-pre-meta"><span>INDLÆSER</span><span class="sd-pre-pct">0%</span></div>' +
      '<div class="sd-pre-note"></div></div>';
    pre.innerHTML = h;
    root.appendChild(pre);
  }
  function paintProgress() {
    if (!pre) return;
    var segs = pre.querySelectorAll(".sd-pre-bar i"), n = Math.round(preState.shown / 100 * segs.length), i;
    for (i = 0; i < segs.length; i++) segs[i].className = i < n ? "on" : "";
    var p = pre.querySelector(".sd-pre-pct"); if (p) p.textContent = Math.round(preState.shown) + "%";
    var nt = pre.querySelector(".sd-pre-note"); if (nt) nt.textContent = preState.note;
  }
  function tick() {
    if (!pre || preState.done) return;
    preState.shown += Math.max(1, (preState.target - preState.shown) * 0.2);
    if (preState.shown > preState.target) preState.shown = preState.target;
    paintProgress();
    win.requestAnimationFrame ? win.requestAnimationFrame(tick) : win.setTimeout(tick, 40);
  }
  function finishPre() {
    if (!pre || preState.done) return;
    preState.done = true;
    preState.target = preState.shown = 100; paintProgress();
    store(false, SEEN, "1");
    var node = pre;
    node.classList.add("is-out");
    root.classList.add("sd-ready");
    var kill = function () { if (node.parentNode) node.parentNode.removeChild(node); };
    node.addEventListener("transitionend", kill);
    win.setTimeout(kill, 800);
  }
  function whenAll() {
    var minMs = preState.full ? 900 : 120;
    var maxMs = 6000, parts = [];
    // 1) DOM + subresources
    parts.push(new Promise(function (res) {
      function chk() { if (doc.readyState === "interactive") preState.target = Math.max(preState.target, 45);
                       if (doc.readyState === "complete") { preState.target = Math.max(preState.target, 80); res(); } }
      if (doc.readyState === "complete") { preState.target = 80; res(); }
      else { doc.addEventListener("readystatechange", chk); win.addEventListener("load", function () { chk(); res(); }); chk(); }
    }));
    // 2) fonts (never rejects: on failure we proceed with the monospace fallback)
    if (doc.fonts && doc.fonts.ready) {
      var fp = Promise.race([doc.fonts.ready, new Promise(function (r) { win.setTimeout(r, 2500); })]);
      parts.push(fp.then(function () { preState.target = Math.max(preState.target, 92); }).catch(function () {}));
      try { doc.fonts.load('16px "SD Mono"'); doc.fonts.load('16px "SD Pixel"'); } catch (e) {}
    }
    // 3) failed assets are noted, never block
    win.addEventListener("error", function (ev) {
      var t = ev.target; if (t && t !== win && /^(LINK|SCRIPT|IMG)$/.test(t.tagName || "")) { preState.failed++; preState.note = "Nogle filer kunne ikke hentes — fortsætter"; }
    }, true);
    // 4) pages can hold the curtain while their own data initialises
    var started = Date.now();
    Promise.all(parts).then(function () { return Promise.all(preState.holds); }).catch(function () {})
      .then(function () {
        var wait = Math.max(0, minMs - (Date.now() - preState.start));
        win.setTimeout(finishPre, wait);
      });
    win.setTimeout(function () { if (!preState.done) { preState.note = "Det tager lidt længere end ventet…"; } }, 3500);
    win.setTimeout(finishPre, maxMs);   // hard failsafe — never trap the learner behind the curtain
  }

  /* ------------------------------------------- leaving: pixel curtain on link clicks */
  function installTransitions() {
    doc.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-sd-nofx")) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(href)) return;
      var url; try { url = new URL(a.href, location.href); } catch (err) { return; }
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      if (reduced()) return;                       // reduced motion: plain, instant navigation
      e.preventDefault();
      var c = doc.createElement("div");
      c.className = "sd-pre is-quick is-in"; c.setAttribute("aria-hidden", "true");
      c.innerHTML = '<div class="sd-pre-mini"><span class="sd-sprite sd-hop">' + spriteSVG("polle", 6) + "</span></div>";
      root.appendChild(c);
      void c.offsetWidth; c.classList.add("go");
      var go = function () { location.href = a.href; };
      win.setTimeout(go, 230);
      win.setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 1500);   // if navigation is blocked
    }, true);
    win.addEventListener("pageshow", function (e) {
      if (e.persisted) { var all = doc.querySelectorAll(".sd-pre"); for (var i = 0; i < all.length; i++) all[i].parentNode.removeChild(all[i]); }
    });
  }

  /* ----------------------------------------------------- game chrome bar */
  function brandChrome(cls) {
    return '<span class="'+cls+'" lang="da"><picture class="sd-brand-chrome"><source media="(min-width: 761px)" type="image/svg+xml" srcset="'+base+'icons/brand-logo-dark.svg"><source media="(min-width: 761px)" srcset="'+base+'icons/brand-logo-dark.png"><source type="image/svg+xml" srcset="'+base+'icons/brand-mark.svg"><img src="'+base+'icons/brand-mark.png" width="32" height="32" alt="Sjovt Dansk"></picture></span>';
  }
  function buildBar() {
    if (root.hasAttribute("data-sd-nobar") || doc.body.hasAttribute("data-sd-home")) return;
    var logo = brandChrome("sd-bar-logo");
    var controls = '<button type="button" class="sd-bar-btn" id="sd-theme-btn" aria-label="Skift til mørk tilstand" title="Skift til mørk tilstand">MØRK</button>' +
      '<button type="button" class="sd-bar-btn" id="sd-sound-btn" aria-label="Lydeffekter" title="Slå lydeffekter til eller fra (oplæsning med Lyt er upåvirket)">LYD</button>';
    var bar = doc.querySelector(".sd-bar");
    if (bar && bar.hasAttribute("data-sd-static")) {
      /* Keep crawlable static links; replace any previous text-only branding. */
      var oldLogo=bar.querySelector(".sd-bar-logo");
      if(oldLogo)oldLogo.outerHTML=logo;
      else bar.insertAdjacentHTML("beforeend",logo);
      bar.insertAdjacentHTML("beforeend", controls);
    } else if (bar) {
      return;
    } else {
      bar = doc.createElement("nav");
      bar.className = "sd-bar"; bar.setAttribute("aria-label", "Sjovt Dansk");
      bar.innerHTML = '<a class="sd-bar-home" href="' + homeUrl + '"><span class="sd-arr" aria-hidden="true"></span>MENU</a>' + logo + controls;
      doc.body.insertBefore(bar, doc.body.firstChild);
    }
    var tb = bar.querySelector("#sd-theme-btn"), sb = bar.querySelector("#sd-sound-btn");
    function paintSound() {
      var on = soundOn(); sb.setAttribute("aria-pressed", String(on)); sb.textContent = on ? "LYD" : "LYD ✗";
      sb.lang=supportLocale;
      if(supportLocale!=="da"){var copy=navText[supportLocale];sb.textContent=on?copy.sound:copy.muted;sb.setAttribute("aria-label",copy.soundHelp);sb.title=copy.soundHelp;}
      else {sb.setAttribute("aria-label",initialSoundLabel);sb.title=initialSoundTitle;}
    }
    var homeLink=bar.querySelector(".sd-bar-home");
    var homeTextNode=homeLink&&Array.from(homeLink.childNodes).find(function(node){return node.nodeType===3&&node.nodeValue.trim();});
    var initialHomeText=homeTextNode&&homeTextNode.nodeValue;
    var initialSoundLabel=sb.getAttribute("aria-label"), initialSoundTitle=sb.title;
    function paintBarLocale(){
      if(homeTextNode){homeTextNode.nodeValue=supportLocale==="da"?initialHomeText:(homeLink.firstElementChild?"": "← ")+navText[supportLocale].home;homeLink.lang=supportLocale;}
      paintSound();
    }
    theme.bindButton(tb);
    sb.addEventListener("click", function () { sound.toggle(); });
    win.addEventListener("sd:soundchange", paintSound);
    win.addEventListener("sd:localechange",paintBarLocale);
    paintBarLocale();
    // --sd-bar-h = the rendered bar height (it can grow if the bar wraps on narrow screens)
    function measureBar() { var h = Math.round(bar.getBoundingClientRect().height); if (h > 0) root.style.setProperty("--sd-bar-h", h + "px"); }
    measureBar();
    if (win.ResizeObserver) new win.ResizeObserver(measureBar).observe(bar); else win.addEventListener("resize", measureBar);
  }

  /* --------------------------------------------------------- site nav drawer */
  var NAV_GAMES = [
    { t: "Adverbier og bindeord", u: "adverbs.html", en: "Adverbs and Linking Words", uk: "Прислівники й сполучні слова", pl: "Przysłówki i spójniki" },
    { t: "Bøjningsværkstedet", u: "boejningsvaerkstedet/index.html", en: "Word Inflection Workshop", uk: "Майстерня словозміни", pl: "Warsztat odmiany wyrazów" },
    { t: "Dansk Mester", u: "danske-phraser/dansk-mester.html", en: "Danish Master", uk: "Майстер данської", pl: "Mistrz duńskiego" },
    { t: "Danske Antonymer", u: "danish-antonyms-game.html", en: "Danish Antonyms", uk: "Данські антоніми", pl: "Duńskie antonimy" },
    { t: "En/Et-træner", u: "en-og-et/index.html", en: "En/Et Trainer", uk: "Тренажер en/et", pl: "Trener en/et" },
    { t: "Forbindeord", u: "forbindenor/Forbindenor.html", en: "Linking Words", uk: "Слова-зв’язки", pl: "Słowa łączące" },
    { t: "Idiomjægeren", u: "idiomjaeger.html", en: "Idiom Hunter", uk: "Мисливець за ідіомами", pl: "Łowca idiomów" },
    { t: "Konjunktion Crush", u: "konjunktioner/konjunktioner.html", en: "Conjunction Crush", uk: "Сполучники: головоломка", pl: "Spójniki: łamigłówka" },
    { t: "Magiske Verber", u: "magiske_verber.html", en: "Magic Verbs", uk: "Чарівні дієслова", pl: "Magiczne czasowniki" },
    { t: "Ordstillingsdetektiven", u: "ordstilling-detektiv/index.html", en: "Word Order Detective", uk: "Детектив порядку слів", pl: "Detektyw szyku wyrazów" },
    { t: "Præpositionsmester", u: "dansk-praepositioner.html", en: "Preposition Master", uk: "Майстер прийменників", pl: "Mistrz przyimków" },
    { t: "Pronomenmysteriet", u: "pronomenmysteriet/index.html", en: "Pronoun Mystery", uk: "Загадка займенників", pl: "Zagadka zaimków" },
    { t: "Sætningsmaskinen", u: "saetningsmaskinen/index.html", en: "Sentence Builder", uk: "Конструктор речень", pl: "Konstruktor zdań" },
    { t: "Tidsmaskinen", u: "tidsmaskinen/index.html", en: "Time Machine", uk: "Машина часу", pl: "Wehikuł czasu" },
    { t: "Verb-glosekort", u: "danish_flashcards/danish_flashcards_game/index.html", en: "Verb Flashcards", uk: "Картки дієслів", pl: "Fiszki czasowników" },
    { t: "Tal og tid", u: "tal-og-tid/index.html", en: "Numbers and Time", uk: "Числа й час", pl: "Liczby i czas" },
    { t: "Læseforståelse", u: "laeseforstaaelse/index.html", en: "Reading Comprehension", uk: "Розуміння прочитаного", pl: "Czytanie ze zrozumieniem" },
    { t: "Kort og vej", u: "kort-og-vej/index.html", en: "Maps and Directions", uk: "Карти й напрямки", pl: "Mapy i kierunki" },
    { t: "Sammensatte ord", u: "sammensatte-ord/index.html", en: "Compound Words", uk: "Складні слова", pl: "Wyrazy złożone" },
    { t: "Beskedjagten", u: "beskedjagten/index.html", en: "Message Hunt", uk: "Полювання на повідомлення", pl: "Polowanie na wiadomości" },
    { t: "Faste makkerpar", u: "faste-makkerpar/index.html", en: "Word Partnerships", uk: "Сталі словосполучення", pl: "Stałe związki wyrazowe" },
    { t: "Butikslisten", u: "butikslisten/index.html", en: "Shopping List", uk: "Список покупок", pl: "Lista zakupów" },
    { t: "Vælg et svar", u: "vaelg-et-svar/index.html", en: "Choose a Reply", uk: "Обери відповідь", pl: "Wybierz odpowiedź" },
    { t: "Nutids-r-værksted", u: "nutids-r-vaerksted/index.html", en: "Present-tense -r Workshop", uk: "Майстерня закінчення -r", pl: "Warsztat końcówki -r" },
    { t: "Falske venner", u: "falske-venner/index.html", en: "False Friends", uk: "Хибні друзі перекладача", pl: "Fałszywi przyjaciele" }
  ];

  function gameTitle(route, fallback, code) {
    var path = String(route || "").replace(/^\.\//, "");
    var match = NAV_GAMES.find(function(g){return g.u === path;});
    code = validLocale(code || supportLocale);
    if (!match) return {text: fallback, lang: "da"};
    return {text: code === "da" ? (fallback || match.t) : match[code], lang: code};
  }

  function gameRoute(){
    var p=win.location.pathname;
    return NAV_GAMES && NAV_GAMES.some(function(g){return p.endsWith("/"+g.u)||(g.u.endsWith("/index.html")&&p.endsWith("/"+g.u.slice(0,-10)));});
  }
  /* Readiness contract: a game page calls Sjovt.locale.markReady(list) once its per-game
     SjovtGameLocale catalog is complete. list=["da","en","uk","pl"] registers every locale in
     it as ready; the legacy no-argument call (older games, pre-Polish) registers da/en/uk only,
     so a locale missing from the registered set (e.g. pl on an unmigrated game) correctly falls
     back to Danish instead of being reported as translated. */
  var readyLocales = null;
  function localeReady(code){ return readyLocales ? readyLocales.indexOf(code)!==-1 : code==="da"; }
  function paintLocaleCaption(){root.setAttribute("data-sd-ui-locale",localeReady(supportLocale)?supportLocale:"da");}
  function markLocaleReady(locales){

    var list=Array.isArray(locales)&&locales.length?locales.filter(function(c){return localeCodes.indexOf(c)!==-1;}):["da","en","uk"];
    if(list.indexOf("da")===-1)list.unshift("da");
    var merged=localeCodes.filter(function(code){return list.indexOf(code)!==-1||(readyLocales&&readyLocales.indexOf(code)!==-1);});
    if(readyLocales&&merged.join(" ")===readyLocales.join(" "))return;
    readyLocales=merged;
    root.setAttribute("data-sd-locale-ready",readyLocales.join(" "));
    paintLocaleCaption();
    notify("sd:localeready");
  }
  function buildGameLocaleNotice(){
    if(!gameRoute())return;
    var notice=doc.createElement("p");notice.className="sd-game-locale-unavailable";notice.hidden=true;notice.setAttribute("role","status");
    var bar=doc.querySelector(".sd-bar");
    if(bar)bar.insertAdjacentElement("afterend",notice);else doc.body.insertBefore(notice,doc.body.firstChild);
    function paint(){
      notice.lang=supportLocale;notice.textContent=chromeText[supportLocale].fallback;
      notice.hidden=supportLocale==="da"||localeReady(supportLocale);
    }
    win.addEventListener("sd:localechange",paint);win.addEventListener("sd:localeready",paint);paint();
  }

  function buildDrawer() {
    if (root.hasAttribute("data-sd-nobar")) return;
    var home = doc.body.hasAttribute("data-sd-home");
    var gamesHTML = NAV_GAMES.map(function (g) {
      return '<a href="' + siteRoot + g.u + '">' + g.t + "</a>";
    }).join("");
    var drawer = doc.createElement("div");
    drawer.className = "sd-drawer"; drawer.id = "sd-drawer"; drawer.hidden = true;
    drawer.innerHTML =
      '<div class="sd-drawer-scrim" data-sd-nofx></div>' +
      '<div class="sd-drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">' +
        '<button class="sd-drawer-close" type="button" aria-label="Luk menu">✕</button>' +
        '<div class="sd-drawer-section"><h2>Spil</h2>' + gamesHTML + "</div>" +
        '<div class="sd-drawer-section"><h2>Mere</h2>' +
          '<a href="' + siteRoot + 'blog/index.html">Blog</a>' +
          '<a href="' + siteRoot + 'wiki/index.html" data-sd-learner-wiki>Spilguide</a>' +
          '<a href="' + siteRoot + 'en/index.html">English</a>' +
        "</div>" +
      "</div>";
    doc.body.appendChild(drawer);
    var localePanel = drawer.querySelector(".sd-drawer-panel");

    var localeSelect = bindLocaleSelect(localePanel, home?"home":root.hasAttribute("data-sd-locale-pilot"));
    localePanel.insertBefore(localeSelect.closest("label"), localePanel.querySelector(".sd-drawer-section"));

    var btn = doc.createElement("button");
    btn.type = "button"; btn.className = "sd-menu-btn" + (home ? " sd-menu-btn--floating" : "");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "sd-drawer");
    btn.setAttribute("aria-label", "Åbn menu");
    btn.innerHTML = '<span aria-hidden="true">☰</span>';
    var bar = doc.querySelector(".sd-bar");
    if (home && flagsAvailable()) {
      // The home game's existing theme button moves into the same compact
      // top-right strip rather than overlapping the hero wordmark on phones.
      var homeControls=doc.createElement("div");homeControls.className="sd-home-controls";
      var homeTheme=doc.getElementById("themeBtn");
      homeControls.insertAdjacentHTML("beforeend",brandChrome("sd-home-brand"));
      btn.classList.remove("sd-menu-btn--floating");
      if(homeTheme)homeControls.appendChild(homeTheme);
      homeControls.append(buildLocaleFlags(false),btn);
      doc.body.insertBefore(homeControls,doc.body.firstChild);
    } else if (bar && !home) {
      if (flagsAvailable()) bar.appendChild(buildLocaleFlags(false));
      bar.appendChild(btn);
    } else {
      doc.body.insertBefore(btn, doc.body.firstChild);
      if (flagsAvailable()) doc.body.insertBefore(buildLocaleFlags(true), btn);
    }

    var scrim = drawer.querySelector(".sd-drawer-scrim");
    var closeBtn = drawer.querySelector(".sd-drawer-close");
    function paintDrawerLocale(){
      var copy=navText[supportLocale], sections=drawer.querySelectorAll(".sd-drawer-section");
      localePanel.lang=supportLocale;localePanel.setAttribute("aria-label",copy.menu);
      btn.lang=supportLocale;btn.setAttribute("aria-label",copy.openMenu);
      closeBtn.lang=supportLocale;closeBtn.setAttribute("aria-label",copy.closeMenu);
      sections[0].querySelector("h2").textContent=copy.games;
      sections[1].querySelector("h2").textContent=copy.more;
      sections[0].querySelectorAll("a").forEach(function(link,index){var g=NAV_GAMES[index]; var title=gameTitle(g.u,g.t,supportLocale);link.textContent=title.text;link.lang=title.lang;});
      var extra=sections[1].querySelectorAll("a");extra[0].textContent=copy.blog;extra[0].href=siteRoot+(supportLocale==="en"?"blog/index.html":supportLocale+"/blog/index.html");extra[0].lang=supportLocale;extra[0].hreflang=supportLocale;var wiki=extra[1],wikiLabel={da:"Spilguide",en:"Game guide",uk:"Посібник з ігор",pl:"Przewodnik po grach"};wiki.textContent=wikiLabel[supportLocale];wiki.href=siteRoot+(supportLocale==="da"?"wiki/index.html":supportLocale+"/wiki/index.html");wiki.lang=supportLocale;wiki.hreflang=supportLocale;extra[2].textContent=copy.english;extra[2].lang=supportLocale;extra[2].hreflang="en";
    }
    win.addEventListener("sd:localechange",paintDrawerLocale);paintDrawerLocale();
    var isOpen = false;
    function onKey(e) { if (e.key === "Escape") { e.preventDefault(); hide(); } }
    function show() {
      isOpen = true; drawer.hidden = false; void drawer.offsetWidth; drawer.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true"); doc.body.style.overflow = "hidden";
      closeBtn.focus();
      doc.addEventListener("keydown", onKey, true);
    }
    function hide() {
      if (!isOpen) return;
      isOpen = false; drawer.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false");
      doc.body.style.overflow = ""; doc.removeEventListener("keydown", onKey, true);
      if (reduced()) drawer.hidden = true; else win.setTimeout(function () { if (!isOpen) drawer.hidden = true; }, 220);
      btn.focus();
    }
    btn.addEventListener("click", function () { if (isOpen) hide(); else show(); });
    scrim.addEventListener("click", hide);
    closeBtn.addEventListener("click", hide);
  }

  /* ----------------------------------------------------------------- fx */
  var COLORS = ["#F94F37", "#FFC25A", "#FD9E4F", "#FFFFFF", "#E1AD12", "#2B3FD6"];
  function restart(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  var fx = {
    correct: function (el) { restart(el, "sd-fx-correct"); if (el) fx.burst(el, 8); },
    wrong:   function (el) { restart(el, "sd-fx-wrong"); },
    bump:    function (el) { restart(el, "sd-fx-bump"); },
    enter:   function (el) { restart(el, "sd-enter"); },
    burst: function (el, n) {
      if (reduced() || !el || !el.getBoundingClientRect) return;
      var r = el.getBoundingClientRect(), b = doc.createElement("div"), i;
      b.className = "sd-burst"; b.style.left = (r.left + r.width / 2) + "px"; b.style.top = (r.top + r.height / 2) + "px";
      for (i = 0; i < (n || 8); i++) { var p = doc.createElement("i"), ang = (Math.PI * 2 * i) / (n || 8), d = 28 + (i % 3) * 14;
        p.style.setProperty("--dx", Math.round(Math.cos(ang) * d) + "px"); p.style.setProperty("--dy", Math.round(Math.sin(ang) * d) + "px");
        p.style.setProperty("--c", COLORS[i % COLORS.length]); b.appendChild(p); }
      doc.body.appendChild(b); win.setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 600);
    },
    confetti: function (count) {
      if (reduced()) return;
      var c = doc.createElement("div"), i; c.className = "sd-conf"; c.setAttribute("aria-hidden", "true");
      for (i = 0; i < Math.min(count || 36, 60); i++) { var p = doc.createElement("i");
        p.style.left = (Math.random() * 100) + "%"; p.style.setProperty("--c", COLORS[i % COLORS.length]);
        p.style.setProperty("--dx", Math.round((Math.random() - .5) * 160) + "px"); p.style.setProperty("--r", Math.round(Math.random() * 360) + "deg");
        p.style.setProperty("--t", (1.1 + Math.random() * 0.9).toFixed(2) + "s"); p.style.animationDelay = (Math.random() * 0.4).toFixed(2) + "s"; c.appendChild(p); }
      doc.body.appendChild(c); win.setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 2600);
    },
    celebrate: function () { fx.confetti(40); }
  };

  // Watch elements that games show/hide (class / hidden / style) and play a short enter animation.
  //   Sjovt.watchScreens(".screen, .view, [data-screen]")
  function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }
  function watchScreens(selector) {
    if (!win.MutationObserver) return;
    var last = new WeakMap();
    function scan() {
      var els = doc.querySelectorAll(selector);
      for (var i = 0; i < els.length; i++) { var v = visible(els[i]); if (v && last.get(els[i]) === false) fx.enter(els[i]); last.set(els[i], v); }
    }
    scan();
    new MutationObserver(function () { win.requestAnimationFrame(scan); })
      .observe(doc.body, { attributes: true, subtree: true, attributeFilter: ["class", "hidden", "style"] });
  }

  /* ------------------------------------------------------------- boot */
  buildPre();
  tick();
  whenAll();
  installTransitions();
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", onReady); else onReady();
  function onReady() { buildBar(); buildDrawer(); buildGameLocaleNotice(); hydrateSprites(); }

  win.Sjovt = {
    sprite: sprite, spriteSVG: spriteSVG, hydrate: hydrateSprites, sprites: Object.keys(SPR), fx: fx,
    watchScreens: watchScreens, reduced: reduced, homeUrl: homeUrl, theme: theme, sound: sound, locale: locale,
    hold: function (p) { preState.holds.push(Promise.resolve(p).catch(function () {})); },   // keep curtain until p settles
    ready: function () { finishPre(); }
  };
})();
