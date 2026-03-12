"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SellerService = void 0;
const LinkedList_1 = require("../data-structures/LinkedList");
const types_1 = require("../models/types");
const IdGenerator_1 = require("../utils/IdGenerator");
const Logger_1 = require("../utils/Logger");
/**
 * Manages quote preparation, order review, and fulfillment for the Seller.
 * Corresponds to the "Seller" lane in the process diagram.
 */
class SellerService {
    constructor() {
        this.quoteList = new LinkedList_1.LinkedList();
        this.orderList = new LinkedList_1.LinkedList();
    }
    /**
     * Reviews an incoming RFQ and decides whether to quote or not.
     * Business rule: quotes when there are 2 or more products.
     */
    reviewQuotationRequest(rfq) {
        Logger_1.Logger.step("SELLER", `Reviewing quotation request for RFQ ${rfq.id}`);
        const willQuote = rfq.products.length >= 2;
        Logger_1.Logger.info(`Decision to quote: ${willQuote}`);
        return willQuote;
    }
    /**
     * Prepares an actual quote based on the RFQ
     */
    prepareActualQuote(rfq) {
        Logger_1.Logger.step("SELLER", `Preparing actual quote for RFQ ${rfq.id}`);
        const totalAmount = rfq.products.reduce((sum, p) => sum + p.unitPrice * p.quantity, 0);
        const quote = {
            id: IdGenerator_1.IdGenerator.generate("QTE"),
            rfqId: rfq.id,
            createdAt: new Date(),
            products: rfq.products,
            totalAmount,
            status: types_1.QuoteStatus.SENT,
        };
        this.quoteList.append(quote);
        Logger_1.Logger.info(`Quote created: ${quote.id}`);
        Logger_1.Logger.info(`Total amount: $${totalAmount.toFixed(2)}`);
        Logger_1.Logger.listContents("Quote list", this.quoteList.toArray().map(q => q.id));
        return quote;
    }
    /**
     * Reviews an incoming order and marks it as acceptable or rejected.
     * Business rule: accepts orders with total amount above $100.
     */
    reviewOrder(order) {
        Logger_1.Logger.step("SELLER", `Reviewing order ${order.id}`);
        const isAcceptable = order.totalAmount > 100;
        const updated = this.orderList.find((o) => o.id === order.id);
        if (updated) {
            updated.status = isAcceptable
                ? types_1.OrderStatus.ACCEPTABLE
                : types_1.OrderStatus.REJECTED;
        }
        Logger_1.Logger.info(`Order ${order.id}: ${isAcceptable ? "ACCEPTABLE" : "REJECTED"}`);
        return isAcceptable;
    }
    /**
     * Fulfills an accepted order
     */
    fulfillOrder(order) {
        Logger_1.Logger.step("SELLER", `Fulfilling order ${order.id}`);
        order.status = types_1.OrderStatus.IN_FULFILLMENT;
        this.orderList.append(order);
        Logger_1.Logger.success(`Order ${order.id} is being fulfilled`);
        Logger_1.Logger.listContents("Order list", this.orderList.toArray().map(o => o.id));
        return order;
    }
    /**
     * Returns all quotes stored in the list
     */
    getAllQuotes() {
        return this.quoteList.toArray();
    }
    /**
     * Returns all orders stored in the list
     */
    getAllOrders() {
        return this.orderList.toArray();
    }
}
exports.SellerService = SellerService;
//# sourceMappingURL=SellerService.js.map