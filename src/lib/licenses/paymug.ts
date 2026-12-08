import type { LicenseActivationInput, LicenseDeactivationInput, PaymugLicenseAction, PaymugLicenseResponse } from "./types";

/**
 * Self-hosted fork: the license server is never contacted. Every feature is already
 * unlocked in ./service.ts, so activation, validation and deactivation are disabled.
 */
export async function callPaymugLicenseApi(
	_action: PaymugLicenseAction,
	_input: LicenseActivationInput | LicenseDeactivationInput,
): Promise<PaymugLicenseResponse> {
	throw new Error("License activation is disabled in this build: every feature is already unlocked.");
}
