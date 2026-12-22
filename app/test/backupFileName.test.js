import test from "node:test";
import assert from "node:assert/strict";
import { backupFileName } from "../src/crypto/exportImport.js";

test("Sicherung: Dateiname beginnt mit dem Datum jjjjmmtt (Ortszeit)", () => {
  assert.equal(backupFileName("Muster", new Date(2026, 0, 5, 0, 30)), "20260105_Muster.divrebound.json");
  assert.equal(backupFileName("DivRebound_Schweiz", new Date(2026, 11, 22, 23, 59)), "20261222_DivRebound_Schweiz.divrebound.json");
});
