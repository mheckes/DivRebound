// Neuen Antrag für ein Land anlegen und öffnen (Länderkacheln der Startseite).
// Ersetzt den früheren Dialog components/newCaseWizard.js: Privatvermögen und
// Wohnsitz Deutschland sind Voraussetzung und stehen als Satz auf der
// Startseite, gefragt wird nur noch das Land. Vor jedem Antrag müssen die
// Hinweise aus components/disclaimerModal.js bestätigt werden.

import { getState, setState } from "../store/store.js";
import { navigate } from "../router/router.js";
import * as profileRepo from "../db/profileRepo.js";
import * as caseRepo from "../db/caseRepo.js";
import { stepRoute } from "./caseNav.js";
import { openDisclaimerModal, DISCLAIMER_VERSION } from "../components/disclaimerModal.js";

/**
 * @param {"DK"|"CH"|"IT"|"SE"} targetCountry
 * @returns {Promise<ReclaimCase|null>} null, wenn die Hinweise nicht bestätigt wurden
 */
export async function startCase(targetCountry) {
  if (!(await openDisclaimerModal())) return null;
  const disclaimer = { version: DISCLAIMER_VERSION, acceptedAt: new Date().toISOString() };
  let profile = getState().currentProfile;
  if (!profile) {
    profile = await profileRepo.createProfile("DE");
    setState({ currentProfile: profile });
  }
  const reclaimCase = await caseRepo.createCase(profile, targetCountry, disclaimer);
  setState({ cases: [...getState().cases, reclaimCase], currentCase: reclaimCase });
  navigate(stepRoute(reclaimCase, 1));
  return reclaimCase;
}
