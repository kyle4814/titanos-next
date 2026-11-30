// Types for password auth. No imports, so service.ts can name PasswordStore without a cycle through password.ts.
export interface PwRecord { hash: string; salt: string; iterations: number }
export interface StoredPassword extends PwRecord { accountId: string; name?: string; updatedAt: number }
export type TokenPurpose = "signup" | "reset";
export interface PwToken { hash: string; email: string; purpose: TokenPurpose; expiresAt: number; pw?: PwRecord; name?: string }
export interface PasswordStore {
  passwordFor(accountId: string): Promise<StoredPassword | undefined>;
  setPassword(p: StoredPassword): Promise<void>;
  deletePassword(accountId: string): Promise<void>;
  putToken(t: PwToken): Promise<void>;
  /** Atomic: marks the token used and returns it, only if it matches the purpose, is unused and has not expired. */
  consumeToken(hash: string, purpose: TokenPurpose, now: number): Promise<PwToken | undefined>;
}
