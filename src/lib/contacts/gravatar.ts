/**
 * Self-hosted fork: Gravatar lookups are disabled so contact addresses (hashed) are never sent to
 * gravatar.com. Contacts keep the avatar uploaded in Mailflare, or none.
 */
export async function importGravatarAvatar(
	_env: CloudflareEnv,
	_userId: string,
	_email: string,
): Promise<string | null> {
	return null;
}
