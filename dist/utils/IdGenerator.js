"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdGenerator = void 0;
/**
 * Utility class for generating unique identifiers
 */
class IdGenerator {
    /**
     * Generates a sequential ID with a given prefix
     */
    static generate(prefix) {
        const current = this.counters.get(prefix) ?? 0;
        const next = current + 1;
        this.counters.set(prefix, next);
        return `${prefix}-${String(next).padStart(4, "0")}`;
    }
    /**
     * Resets all counters (useful for testing)
     */
    static reset() {
        this.counters.clear();
    }
}
exports.IdGenerator = IdGenerator;
IdGenerator.counters = new Map();
//# sourceMappingURL=IdGenerator.js.map