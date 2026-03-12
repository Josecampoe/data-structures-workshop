"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const OrderOrchestrator_1 = require("./services/OrderOrchestrator");
const Logger_1 = require("./utils/Logger");
/**
 * Entry point — demonstrates the full store order management process
 * using linked lists across all actors in the process diagram.
 */
function main() {
    Logger_1.Logger.section("STORE ORDER MANAGEMENT SYSTEM");
    console.log("  Data Structure: Singly Linked List");
    console.log("  Pattern: Object-Oriented Programming (OOP)");
    console.log("  Language: TypeScript");
    const orchestrator = new OrderOrchestrator_1.OrderOrchestrator();
    // ── Scenario 1: Standard order with supervisor review ──────────────────
    Logger_1.Logger.section("SCENARIO 1 — Large order (requires supervisor review)");
    const productsA = [
        { id: "P001", name: "Laptop", quantity: 3, unitPrice: 1200 },
        { id: "P002", name: "Monitor", quantity: 3, unitPrice: 450 },
        { id: "P003", name: "Keyboard", quantity: 5, unitPrice: 80 },
        { id: "P004", name: "Mouse", quantity: 5, unitPrice: 40 },
        { id: "P005", name: "Headset", quantity: 3, unitPrice: 150 },
    ];
    orchestrator.runOrderProcess("Alice Johnson", productsA);
    // ── Scenario 2: Small order — no supervisor needed ─────────────────────
    Logger_1.Logger.section("SCENARIO 2 — Small order (no supervisor review)");
    const productsB = [
        { id: "P006", name: "USB Hub", quantity: 2, unitPrice: 35 },
        { id: "P007", name: "Webcam", quantity: 2, unitPrice: 90 },
    ];
    orchestrator.runOrderProcess("Bob Smith", productsB);
    // ── Final summary of all lists ─────────────────────────────────────────
    orchestrator.printSystemSummary();
}
main();
//# sourceMappingURL=index.js.map