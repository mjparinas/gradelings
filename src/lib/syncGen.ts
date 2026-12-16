// Generation counter for in-flight sync vs device wipe. Kept out of sync.ts so store can bump
// it without a circular import (and so tests that mock sync don't have to stub this).

let syncGen = 0;

/** Current generation; in-flight syncs compare against the value they captured at start. */
export function syncGeneration(): number {
  return syncGen;
}

/** Bumps when the device store is wiped so in-flight syncs must not merge remote data back in. */
export function bumpSyncGeneration() {
  syncGen++;
}
