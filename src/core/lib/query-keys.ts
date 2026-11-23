import { mergeQueryKeys } from '@lukemorales/query-key-factory';
import { authKeys } from '@/core/auth/auth.keys';

/**
 * Registry for app-wide (core) TanStack Query keys.
 * Core must not import domains, so each domain keeps its own keys in
 * `src/domains/<domain>/<domain>.keys.ts` (createQueryKeys) and uses them directly.
 * Only keys that live in core are merged here.
 */
export const queryKeys = mergeQueryKeys(authKeys);
