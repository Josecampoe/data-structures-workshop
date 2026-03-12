"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActorRole = exports.OrderStatus = exports.QuoteStatus = void 0;
/**
 * Possible statuses for a quote
 */
var QuoteStatus;
(function (QuoteStatus) {
    QuoteStatus["PENDING"] = "PENDING";
    QuoteStatus["APPROVED"] = "APPROVED";
    QuoteStatus["REJECTED"] = "REJECTED";
    QuoteStatus["SENT"] = "SENT";
})(QuoteStatus || (exports.QuoteStatus = QuoteStatus = {}));
/**
 * Possible statuses for an order
 */
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING_REVIEW"] = "PENDING_REVIEW";
    OrderStatus["ACCEPTABLE"] = "ACCEPTABLE";
    OrderStatus["REJECTED"] = "REJECTED";
    OrderStatus["IN_FULFILLMENT"] = "IN_FULFILLMENT";
    OrderStatus["INVOICED"] = "INVOICED";
    OrderStatus["DELIVERED"] = "DELIVERED";
    OrderStatus["PAYMENT_RECEIVED"] = "PAYMENT_RECEIVED";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
/**
 * Roles involved in the order process
 */
var ActorRole;
(function (ActorRole) {
    ActorRole["SHIPPING_OFFICE"] = "SHIPPING_OFFICE";
    ActorRole["BUYER_AGENT"] = "BUYER_AGENT";
    ActorRole["SUPERVISOR"] = "SUPERVISOR";
    ActorRole["SELLER"] = "SELLER";
    ActorRole["RECEIVE_AGENT"] = "RECEIVE_AGENT";
})(ActorRole || (exports.ActorRole = ActorRole = {}));
//# sourceMappingURL=types.js.map