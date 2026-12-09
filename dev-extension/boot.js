// Runs after showmenext.global.js (window.ShowMeNext) and flows.js (SHOWMENEXT_FLOWS).
ShowMeNext.init({
  flows: globalThis.SHOWMENEXT_FLOWS,
  language: "en",
  languages: ["en", "hi"],
  color: "#0b5fd9",
  onEvent: (e) => console.debug("[showmenext]", e),
});
