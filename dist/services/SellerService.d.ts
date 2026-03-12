import { IRequestForQuote, IQuote, IOrder } from "../models/types";
/**
 * Manages quote preparation, order review, and fulfillment for the Seller.
 * Corresponds to the "Seller" lane in the process diagram.
 */
export declare class SellerService {
    private quoteList;
    private orderList;
    constructor();
    /**
     * Reviews an incoming RFQ and decides whether to quote or not.
     * Business rule: quotes when there are 2 or more products.
     */
    reviewQuotationRequest(rfq: IRequestForQuote): boolean;
    /**
     * Prepares an actual quote based on the RFQ
     */
    prepareActualQuote(rfq: IRequestForQuote): IQuote;
    /**
     * Reviews an incoming order and marks it as acceptable or rejected.
     * Business rule: accepts orders with total amount above $100.
     */
    reviewOrder(order: IOrder): boolean;
    /**
     * Fulfills an accepted order
     */
    fulfillOrder(order: IOrder): IOrder;
    /**
     * Returns all quotes stored in the list
     */
    getAllQuotes(): IQuote[];
    /**
     * Returns all orders stored in the list
     */
    getAllOrders(): IOrder[];
}
//# sourceMappingURL=SellerService.d.ts.map