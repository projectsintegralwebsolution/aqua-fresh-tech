/**
 * Centralized temporary preview mode configuration.
 *
 * - true  : Temporarily restricts all inner pages by redirecting them (307)
 *           to the Homepage (/). Header navigation and homepage remain completely unchanged.
 * - false : Full website mode. All inner pages become accessible again automatically.
 */
export const HOME_ONLY_PREVIEW = true;
