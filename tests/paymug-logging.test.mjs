import assert from "node:assert/strict";
import test from "node:test";
import { loadApp } from "./helpers/real-db.mjs";

const { app } = await loadApp("paymug-logging", `export { callPaymugLicenseApi } from "./src/lib/licenses/paymug.ts";`);
const input = { licenseKey: "LICENSE-SECRET-KEY-123", productId: "p", instanceId: "i", instanceUrl: "https://mail.example.com", appVersion: "0.5.5" };

test("self-hosted fork: the license server is never contacted", async (t) => {
	const realFetch = globalThis.fetch;
	let calls = 0;
	globalThis.fetch = async () => { calls++; return new Response("{}"); };
	t.after(() => { globalThis.fetch = realFetch; });
	for (const action of ["activate", "validate", "deactivate"]) {
		await assert.rejects(app.callPaymugLicenseApi(action, input), /disabled in this build/);
	}
	assert.equal(calls, 0);
});
