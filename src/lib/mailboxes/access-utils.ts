import type { AppDatabase } from "@/db";

/** Self-hosted fork: Team mailbox sharing is always enabled. */
export async function isTeamMailboxSharingEnabled(_db: AppDatabase): Promise<boolean> {
	return true;
}
