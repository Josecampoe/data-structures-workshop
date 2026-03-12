"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupervisorService = void 0;
const LinkedList_1 = require("../data-structures/LinkedList");
const Logger_1 = require("../utils/Logger");
/**
 * Evaluates and approves or rejects RFQs requiring supervision.
 * Corresponds to the "Supervisor" lane in the process diagram.
 */
class SupervisorService {
    constructor() {
        this.evaluatedRFQList = new LinkedList_1.LinkedList();
    }
    /**
     * Evaluates a quote request and decides to approve or reject.
     * Business rule: approves if the number of products is 5 or fewer.
     */
    evaluateQuoteRequest(rfq) {
        Logger_1.Logger.step("SUPERVISOR", `Evaluating RFQ ${rfq.id}`);
        const approved = rfq.products.length <= 5;
        this.evaluatedRFQList.append({ rfqId: rfq.id, approved });
        if (approved) {
            Logger_1.Logger.success(`RFQ ${rfq.id} APPROVED for quoting`);
        }
        else {
            Logger_1.Logger.error(`RFQ ${rfq.id} REJECTED — too many product lines`);
        }
        Logger_1.Logger.listContents("Evaluation list", this.evaluatedRFQList.toArray());
        return approved;
    }
    /**
     * Returns the approval history list
     */
    getEvaluationHistory() {
        return this.evaluatedRFQList.toArray();
    }
}
exports.SupervisorService = SupervisorService;
//# sourceMappingURL=SupervisorService.js.map