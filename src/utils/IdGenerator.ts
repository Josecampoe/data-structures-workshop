/**
 * Utility class for generating unique identifiers
 */
export class IdGenerator {
  private static counters: Map<string, number> = new Map();

  /**
   * Generates a sequential ID with a given prefix
   */
  public static generate(prefix: string): string {
    const current = this.counters.get(prefix) ?? 0;
    const next = current + 1;
    this.counters.set(prefix, next);
    return `${prefix}-${String(next).padStart(4, "0")}`;
  }

  /**
   * Resets all counters (useful for testing)
   */
  public static reset(): void {
    this.counters.clear();
  }
}
