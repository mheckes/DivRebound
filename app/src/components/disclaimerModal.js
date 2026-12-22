// Hinweise vor jedem neuen Antrag ("Bevor du startest"). Aufgerufen aus
// util/startCase.js, der einzigen Stelle, die Anträge anlegt. Der Nutzer muss
// aktiv zustimmen; bei Abbruch entsteht kein Antrag.

/** Bei inhaltlichen Textänderungen hochsetzen, wird beim Antrag gespeichert */
export const DISCLAIMER_VERSION = "2026-12-22";

const SECTIONS = [
  {
    title: "Du bist verantwortlich",
    text: "DivRebound ist ein zusätzliches Hilfsmittel, mit dem du ausländische Quellensteuer selbständig und eigenverantwortlich zurückforderst. Du prüfst, unterschreibst und stellst den Antrag selbst. Eine Steuerberatung ersetzt DivRebound nicht.",
  },
  {
    title: "Angaben können sich ändern",
    text: "Beträge und Fristen sind Richtwerte. Informationen können fehlerhaft oder nicht mehr aktuell sein, etwa wenn ausländische Steuerbehörden ihre Abläufe oder Formulare ändern.",
  },
  {
    title: "Keine Garantie, keine Haftung",
    text: "DivRebound übernimmt keine Garantie und keine Haftung für die Richtigkeit der dargestellten und bereitgestellten Informationen. Das gilt auch für erstellte Unterlagen (wie z. B. ausgefüllte Formulare).",
  },
];

/** @returns {Promise<boolean>} true = zugestimmt, false = abgebrochen */
export function openDisclaimerModal() {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.className = "dr-modal-overlay";
    overlay.innerHTML = `
      <div class="dr-modal disclaimer-modal" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
        <h2 class="dr-modal-title" id="disclaimer-title">Bevor du startest</h2>
        ${SECTIONS.map((s) => `<section class="disclaimer-section"><h3>${s.title}</h3><p>${s.text}</p></section>`).join("")}
        <label class="disclaimer-accept">
          <input type="checkbox" data-accept>
          <span>Ich habe die Hinweise gelesen und bin damit einverstanden.</span>
        </label>
        <div class="dr-modal-actions">
          <button class="btn-secondary" data-cancel type="button">Abbrechen</button>
          <button class="btn-primary" data-confirm type="button" disabled>Antrag starten</button>
        </div>
      </div>`;
    document.getElementById("divrebound-app").appendChild(overlay);

    const accept = overlay.querySelector("[data-accept]");
    const confirm = overlay.querySelector("[data-confirm]");
    const close = (result) => {
      overlay.remove();
      document.removeEventListener("keydown", onKey);
      resolve(result);
    };
    const onKey = (e) => e.key === "Escape" && close(false);
    document.addEventListener("keydown", onKey);
    accept.addEventListener("change", () => {
      confirm.disabled = !accept.checked;
    });
    overlay.addEventListener("click", (e) => e.target === overlay && close(false));
    overlay.querySelector("[data-cancel]").addEventListener("click", () => close(false));
    confirm.addEventListener("click", () => close(true));
    accept.focus();
  });
}
