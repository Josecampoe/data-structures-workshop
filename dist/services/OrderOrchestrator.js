"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderOrchestrator = void 0;
const ShippingOfficeService_1 = require("../services/ShippingOfficeService");
const BuyerAgentService_1 = require("../services/BuyerAgentService");
const SupervisorService_1 = require("../services/SupervisorService");
const SellerService_1 = require("../services/SellerService");
const ReceiveAgentService_1 = require("../services/ReceiveAgentService");
const types_1 = require("../models/types");
const IdGenerator_1 = require("../utils/IdGenerator");
const Logger_1 = require("../utils/Logger");
/**
 * Orchestrates the complete order management process.
 * Coordinates all actors following the process diagram flow.
 */
class OrderOrchestrator {
    constructor() {
        this.shippingOffice = new ShippingOfficeService_1.ShippingOfficeService();
        this.buyerAgent = new BuyerAgentService_1.BuyerAgentService();
        this.supervisor = new SupervisorService_1.SupervisorService();
        this.seller = new SellerService_1.SellerService();
        this.receiveAgent = new ReceiveAgentService_1.ReceiveAgentService();
    }
    /**
     * Runs the full order process from requisition to product delivery.
     * @param requestedBy - Name of the person placing the requisition
     * @param products - List of products being requested
     */
    runOrderProcess(requestedBy, products) {
        Logger_1.Logger.section(`Order process started for: ${requestedBy}`);
        // ─── STEP 1: Shipping Office prepares requisition ───────────────────
        const requisition = this.shippingOffice.prepareRequisition(requestedBy, products);
        // ─── STEP 2: Buyer Agent prepares RFQ ───────────────────────────────
        const totalEstimate = products.reduce((sum, p) => sum + p.unitPrice * p.quantity, 0);
        const needsReview = totalEstimate > 5000;
        const rfq = this.buyerAgent.prepareRFQ(requisition, needsReview);
        // ─── STEP 3: Supervisor evaluates if review is needed ───────────────
        if (rfq.needsReview) {
            Logger_1.Logger.step("PROCESS", "RFQ requires supervisor review");
            const approved = this.supervisor.evaluateQuoteRequest(rfq);
            if (!approved) {
                Logger_1.Logger.error("Process halted — supervisor rejected the RFQ");
                return;
            }
        }
        else {
            Logger_1.Logger.step("PROCESS", "RFQ does not need supervisor review — skipping");
        }
        // ─── STEP 4: Seller reviews and prepares quote ───────────────────────
        const willQuote = this.seller.reviewQuotationRequest(rfq);
        if (!willQuote) {
            Logger_1.Logger.error("Process halted — seller declined to quote");
            return;
        }
        const quote = this.seller.prepareActualQuote(rfq);
        // ─── STEP 5: Buyer Agent reviews actual quote ────────────────────────
        const quoteAcceptable = this.buyerAgent.reviewActualQuote(quote.id, quote.totalAmount);
        if (!quoteAcceptable) {
            Logger_1.Logger.warn("Quote not acceptable — sending revised quote response");
            Logger_1.Logger.warn("Process flow: sending quote response back to seller");
            // In a full system this would loop back; here we log and continue for demo purposes
        }
        // ─── STEP 6: Prepare the order ───────────────────────────────────────
        Logger_1.Logger.step("BUYER AGENT", "Preparing order from accepted quote");
        const order = {
            id: IdGenerator_1.IdGenerator.generate("ORD"),
            quoteId: quote.id,
            createdAt: new Date(),
            products: quote.products,
            totalAmount: quote.totalAmount,
            status: types_1.OrderStatus.PENDING_REVIEW,
        };
        Logger_1.Logger.info(`Order created: ${order.id}`);
        // ─── STEP 7: Seller reviews the order ────────────────────────────────
        const orderAcceptable = this.seller.reviewOrder(order);
        if (!orderAcceptable) {
            Logger_1.Logger.error("Order rejected by seller — sending revised quote");
            return;
        }
        // ─── STEP 8: Seller fulfills the order ───────────────────────────────
        const fulfilledOrder = this.seller.fulfillOrder(order);
        // ─── STEP 9: Receive Agent prepares invoice and receives payment ─────
        const invoice = this.receiveAgent.prepareOrderInvoice(fulfilledOrder);
        const paidInvoice = this.receiveAgent.receivePaymentFromCustomer(invoice);
        // ─── STEP 10: Products are received ──────────────────────────────────
        const deliveredOrder = this.receiveAgent.receiveOrderedProduct(fulfilledOrder);
        Logger_1.Logger.section("PROCESS COMPLETED SUCCESSFULLY");
        Logger_1.Logger.success(`Order: ${deliveredOrder.id}`);
        Logger_1.Logger.success(`Invoice: ${paidInvoice.id} — Paid: ${paidInvoice.paid}`);
        Logger_1.Logger.success(`Status: ${deliveredOrder.status}`);
    }
    /**
     * Prints a summary of all lists in the system
     */
    printSystemSummary() {
        Logger_1.Logger.section("SYSTEM LISTS SUMMARY");
        const requisitions = this.shippingOffice.getAllRequisitions();
        Logger_1.Logger.listContents("Requisitions", requisitions.map((r) => `${r.id} — by ${r.requestedBy}`));
        const rfqs = this.buyerAgent.getAllRFQs();
        Logger_1.Logger.listContents("Requests for Quote (RFQs)", rfqs.map((r) => `${r.id} — needsReview: ${r.needsReview}`));
        const quotes = this.seller.getAllQuotes();
        Logger_1.Logger.listContents("Quotes", quotes.map((q) => `${q.id} — $${q.totalAmount.toFixed(2)}`));
        const orders = this.seller.getAllOrders();
        Logger_1.Logger.listContents("Orders (Seller view)", orders.map((o) => `${o.id} — ${o.status}`));
        const invoices = this.receiveAgent.getAllInvoices();
        Logger_1.Logger.listContents("Invoices", invoices.map((i) => `${i.id} — paid: ${i.paid}`));
        const received = this.receiveAgent.getReceivedOrders();
        Logger_1.Logger.listContents("Received Orders", received.map((o) => `${o.id} — ${o.status}`));
    }
}
exports.OrderOrchestrator = OrderOrchestrator;
//# sourceMappingURL=OrderOrchestrator.js.map