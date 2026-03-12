import { IRequestForQuote } from "../models/types";
/**
 * Evaluates and approves or rejects RFQs requiring supervision.
 * Corresponds to the "Supervisor" lane in the process diagram.
 */
export declare class SupervisorService {
    private evaluatedRFQList;
    constructor();
    /**
     * Evaluates a quote request and decides to approve or reject.
     * Business rule: approves if the number of products is 5 or fewer.
     */
    evaluateQuoteRequest(rfq: IRequestForQuote): boolean;
    /**
     * Returns the approval history list
     */
    getEvaluationHistory(): {
        rfqId: string;
        approved: boolean;
    }[];
}
//# sourceMappingURL=SupervisorService.d.ts.map