"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceiveAgentService = void 0;
const LinkedList_1 = require("../data-structures/LinkedList");
const types_1 = require("../models/types");
const IdGenerator_1 = require("../utils/IdGenerator");
const Logger_1 = require("../utils/Logger");
/**
 * Handles invoice preparation, payment reception, and product reception.
 * Corresponds to the "Receive Agent" lane in the process diagram.
 */
class ReceiveAgentService {
    constructor() {
        this.invoiceList = new LinkedList_1.LinkedList();
        this.receivedOrderList = new LinkedList_1.LinkedList();
    }
    /**
     * Prepares an invoice for a fulfilled order
     */
    prepareOrderInvoice(order) {
        Logger_1.Logger.step("RECEIVE AGENT", `Preparing invoice for order ${order.id}`);
        const invoice = {
            id: IdGenerator_1.IdGenerator.generate("INV"),
            orderId: order.id,
            issuedAt: new Date(),
            totalAmount: order.totalAmount,
            paid: false,
        };
        this.invoiceList.append(invoice);
        order.status = types_1.OrderStatus.INVOICED;
        order.invoiceId = invoice.id;
        Logger_1.Logger.info(`Invoice created: ${invoice.id}`);
        Logger_1.Logger.info(`Amount due: $${invoice.totalAmount.toFixed(2)}`);
        Logger_1.Logger.listContents("Invoice list", this.invoiceList.toArray().map(i => i.id));
        return invoice;
    }
    /**
     * Records payment received from the customer
     */
    receivePaymentFromCustomer(invoice) {
        Logger_1.Logger.step("RECEIVE AGENT", `Receiving payment for invoice ${invoice.id}`);
        const found = this.invoiceList.find((i) => i.id === invoice.id);
        if (found) {
            found.paid = true;
        }
        Logger_1.Logger.success(`Payment received for invoice ${invoice.id}`);
        return { ...invoice, paid: true };
    }
    /**
     * Records that the ordered product has been physically received
     */
    receiveOrderedProduct(order) {
        Logger_1.Logger.step("RECEIVE AGENT", `Receiving ordered products for order ${order.id}`);
        order.status = types_1.OrderStatus.DELIVERED;
        this.receivedOrderList.append(order);
        Logger_1.Logger.success(`Products for order ${order.id} have been received`);
        Logger_1.Logger.listContents("Received orders list", this.receivedOrderList.toArray().map((o) => o.id));
        return order;
    }
    /**
     * Returns all invoices
     */
    getAllInvoices() {
        return this.invoiceList.toArray();
    }
    /**
     * Returns all received orders
     */
    getReceivedOrders() {
        return this.receivedOrderList.toArray();
    }
}
exports.ReceiveAgentService = ReceiveAgentService;
//# sourceMappingURL=ReceiveAgentService.js.map