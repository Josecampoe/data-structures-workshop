"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuyerAgentService = void 0;
const LinkedList_1 = require("../data-structures/LinkedList");
const IdGenerator_1 = require("../utils/IdGenerator");
const Logger_1 = require("../utils/Logger");
/**
 * Handles RFQ preparation and review routing for the Buyer Agent.
 * Corresponds to the "Buyer Agent" lane in the process diagram.
 */
class BuyerAgentService {
    constructor() {
        this.rfqList = new LinkedList_1.LinkedList();
    }
    /**
     * Prepares a Request for Quote from a requisition.
     * Decides if it needs supervisor review based on total estimated value.
     */
    prepareRFQ(requisition, needsReview) {
        Logger_1.Logger.step("BUYER AGENT", "Preparing Request for Quote (RFQ)");
        const rfq = {
            id: IdGenerator_1.IdGenerator.generate("RFQ"),
            requisitionId: requisition.id,
            createdAt: new Date(),
            needsReview,
            products: requisition.products,
        };
        this.rfqList.append(rfq);
        Logger_1.Logger.info(`RFQ created: ${rfq.id}`);
        Logger_1.Logger.info(`Needs supervisor review: ${needsReview}`);
        Logger_1.Logger.listContents("RFQ list", this.rfqList.toArray().map(r => r.id));
        return rfq;
    }
    /**
     * Simulates reviewing the actual quote received from the seller.
     * Returns true if the quote is acceptable, false otherwise.
     */
    reviewActualQuote(quoteId, totalAmount) {
        Logger_1.Logger.step("BUYER AGENT", `Reviewing actual quote ${quoteId}`);
        // Business rule: accept quotes below 10,000
        const isAcceptable = totalAmount < 10000;
        Logger_1.Logger.info(`Quote amount: $${totalAmount} — ${isAcceptable ? "ACCEPTABLE" : "NOT ACCEPTABLE"}`);
        return isAcceptable;
    }
    /**
     * Returns all RFQs created by this agent
     */
    getAllRFQs() {
        return this.rfqList.toArray();
    }
}
exports.BuyerAgentService = BuyerAgentService;
//# sourceMappingURL=BuyerAgentService.js.map