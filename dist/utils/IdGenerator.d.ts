/**
 * Utility class for generating unique identifiers
 */
export declare class IdGenerator {
    private static counters;
    /**
     * Generates a sequential ID with a given prefix
     */
    static generate(prefix: string): string;
    /**
     * Resets all counters (useful for testing)
     */
    static reset(): void;
}
//# sourceMappingURL=IdGenerator.d.ts.map