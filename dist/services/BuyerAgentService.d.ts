import { IRequisition, IRequestForQuote } from "../models/types";
/**
 * Handles RFQ preparation and review routing for the Buyer Agent.
 * Corresponds to the "Buyer Agent" lane in the process diagram.
 */
export declare class BuyerAgentService {
    private rfqList;
    constructor();
    /**
     * Prepares a Request for Quote from a requisition.
     * Decides if it needs supervisor review based on total estimated value.
     */
    prepareRFQ(requisition: IRequisition, needsReview: boolean): IRequestForQuote;
    /**
     * Simulates reviewing the actual quote received from the seller.
     * Returns true if the quote is acceptable, false otherwise.
     */
    reviewActualQuote(quoteId: string, totalAmount: number): boolean;
    /**
     * Returns all RFQs created by this agent
     */
    getAllRFQs(): IRequestForQuote[];
}
//# sourceMappingURL=BuyerAgentService.d.ts.map