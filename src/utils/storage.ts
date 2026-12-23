import type { WorkspaceState } from '../types/caie';
import { buildDefaultWorkspaceState } from './caieLogic';

const STORAGE_KEY = 'meridian_caie_workspace_v1';

/**
 * Storage adapter interface.
 * Swap localStorage implementation here for Supabase / PostgreSQL when adding
 * user authentication and cross-device sync:
 *   - load(): fetch user_workspaces row from Supabase using session.user.id
 *   - save(): upsert serialized WorkspaceState to user_workspaces
 */
export const storageAdapter = {
  hasSavedSession(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  },

  load(): WorkspaceState {
    if (typeof window === 'undefined') {
      return buildDefaultWorkspaceState();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildDefaultWorkspaceState();
      const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
      const fallback = buildDefaultWorkspaceState();
      return {
        ...fallback,
        ...parsed,
        weakTopics: {
          ...fallback.weakTopics,
          ...(parsed.weakTopics ?? {}),
        },
        customTools: Array.isArray(parsed.customTools) ? parsed.customTools : [],
        bookmarkedPaperIds: Array.isArray(parsed.bookmarkedPaperIds)
          ? parsed.bookmarkedPaperIds
          : fallback.bookmarkedPaperIds,
        recentLocalPdfs: Array.isArray(parsed.recentLocalPdfs)
          ? parsed.recentLocalPdfs
          : [],
        localPdfScratchpads:
          parsed.localPdfScratchpads && typeof parsed.localPdfScratchpads === 'object'
            ? parsed.localPdfScratchpads
            : {},
      };
    } catch {
      return buildDefaultWorkspaceState();
    }
  },

  save(state: WorkspaceState): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted iframe/private browsing contexts
    }
  },

  reset(): WorkspaceState {
    const fresh = buildDefaultWorkspaceState();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    return fresh;
  },
};
