import { IProduct } from "../models/types";
/**
 * Orchestrates the complete order management process.
 * Coordinates all actors following the process diagram flow.
 */
export declare class OrderOrchestrator {
    private readonly shippingOffice;
    private readonly buyerAgent;
    private readonly supervisor;
    private readonly seller;
    private readonly receiveAgent;
    constructor();
    /**
     * Runs the full order process from requisition to product delivery.
     * @param requestedBy - Name of the person placing the requisition
     * @param products - List of products being requested
     */
    runOrderProcess(requestedBy: string, products: IProduct[]): void;
    /**
     * Prints a summary of all lists in the system
     */
    printSystemSummary(): void;
}
//# sourceMappingURL=OrderOrchestrator.d.ts.map