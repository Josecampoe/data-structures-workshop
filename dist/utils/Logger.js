"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
/**
 * Simple logger utility for displaying process steps
 */
class Logger {
    static section(title) {
        console.log(`\n${this.DIVIDER}`);
        console.log(`  ${title.toUpperCase()}`);
        console.log(this.DIVIDER);
    }
    static step(actor, action) {
        console.log(`\n[${actor}] ${action}`);
        console.log(this.SUB_DIVIDER);
    }
    static info(message, data) {
        console.log(`  ✔ ${message}`);
        if (data !== undefined) {
            console.log("   ", JSON.stringify(data, null, 2).replace(/\n/g, "\n    "));
        }
    }
    static warn(message) {
        console.log(`  ⚠ ${message}`);
    }
    static success(message) {
        console.log(`  ✅ ${message}`);
    }
    static error(message) {
        console.log(`  ❌ ${message}`);
    }
    static listContents(label, items) {
        console.log(`\n  📋 ${label} (${items.length} items):`);
        items.forEach((item, index) => {
            console.log(`    [${index}] ${JSON.stringify(item)}`);
        });
    }
}
exports.Logger = Logger;
Logger.DIVIDER = "=".repeat(60);
Logger.SUB_DIVIDER = "-".repeat(60);
//# sourceMappingURL=Logger.js.map