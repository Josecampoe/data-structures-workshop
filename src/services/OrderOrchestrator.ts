import { ShippingOfficeService } from "../services/ShippingOfficeService";
import { BuyerAgentService } from "../services/BuyerAgentService";
import { SupervisorService } from "../services/SupervisorService";
import { SellerService } from "../services/SellerService";
import { ReceiveAgentService } from "../services/ReceiveAgentService";
import { IProduct, IOrder, OrderStatus } from "../models/types";
import { IdGenerator } from "../utils/IdGenerator";
import { Logger } from "../utils/Logger";

/**
 * Orchestrates the complete order management process.
 * Coordinates all actors following the process diagram flow.
 */
export class OrderOrchestrator {
  private readonly shippingOffice: ShippingOfficeService;
  private readonly buyerAgent: BuyerAgentService;
  private readonly supervisor: SupervisorService;
  private readonly seller: SellerService;
  private readonly receiveAgent: ReceiveAgentService;

  constructor() {
    this.shippingOffice = new ShippingOfficeService();
    this.buyerAgent = new BuyerAgentService();
    this.supervisor = new SupervisorService();
    this.seller = new SellerService();
    this.receiveAgent = new ReceiveAgentService();
  }

  /**
   * Runs the full order process from requisition to product delivery.
   * @param requestedBy - Name of the person placing the requisition
   * @param products - List of products being requested
   */
  public runOrderProcess(requestedBy: string, products: IProduct[]): void {
    Logger.section(`Order process started for: ${requestedBy}`);

    // ─── STEP 1: Shipping Office prepares requisition ───────────────────
    const requisition = this.shippingOffice.prepareRequisition(
      requestedBy,
      products
    );

    // ─── STEP 2: Buyer Agent prepares RFQ ───────────────────────────────
    const totalEstimate = products.reduce(
      (sum, p) => sum + p.unitPrice * p.quantity,
      0
    );
    const needsReview = totalEstimate > 5_000;
    const rfq = this.buyerAgent.prepareRFQ(requisition, needsReview);

    // ─── STEP 3: Supervisor evaluates if review is needed ───────────────
    if (rfq.needsReview) {
      Logger.step("PROCESS", "RFQ requires supervisor review");
      const approved = this.supervisor.evaluateQuoteRequest(rfq);

      if (!approved) {
        Logger.error("Process halted — supervisor rejected the RFQ");
        return;
      }
    } else {
      Logger.step("PROCESS", "RFQ does not need supervisor review — skipping");
    }

    // ─── STEP 4: Seller reviews and prepares quote ───────────────────────
    const willQuote = this.seller.reviewQuotationRequest(rfq);
    if (!willQuote) {
      Logger.error("Process halted — seller declined to quote");
      return;
    }

    const quote = this.seller.prepareActualQuote(rfq);

    // ─── STEP 5: Buyer Agent reviews actual quote ────────────────────────
    const quoteAcceptable = this.buyerAgent.reviewActualQuote(
      quote.id,
      quote.totalAmount
    );

    if (!quoteAcceptable) {
      Logger.warn("Quote not acceptable — sending revised quote response");
      Logger.warn("Process flow: sending quote response back to seller");
      // In a full system this would loop back; here we log and continue for demo purposes
    }

    // ─── STEP 6: Prepare the order ───────────────────────────────────────
    Logger.step("BUYER AGENT", "Preparing order from accepted quote");

    const order: IOrder = {
      id: IdGenerator.generate("ORD"),
      quoteId: quote.id,
      createdAt: new Date(),
      products: quote.products,
      totalAmount: quote.totalAmount,
      status: OrderStatus.PENDING_REVIEW,
    };

    Logger.info(`Order created: ${order.id}`);

    // ─── STEP 7: Seller reviews the order ────────────────────────────────
    const orderAcceptable = this.seller.reviewOrder(order);

    if (!orderAcceptable) {
      Logger.error("Order rejected by seller — sending revised quote");
      return;
    }

    // ─── STEP 8: Seller fulfills the order ───────────────────────────────
    const fulfilledOrder = this.seller.fulfillOrder(order);

    // ─── STEP 9: Receive Agent prepares invoice and receives payment ─────
    const invoice = this.receiveAgent.prepareOrderInvoice(fulfilledOrder);
    const paidInvoice = this.receiveAgent.receivePaymentFromCustomer(invoice);

    // ─── STEP 10: Products are received ──────────────────────────────────
    const deliveredOrder =
      this.receiveAgent.receiveOrderedProduct(fulfilledOrder);

    Logger.section("PROCESS COMPLETED SUCCESSFULLY");
    Logger.success(`Order: ${deliveredOrder.id}`);
    Logger.success(`Invoice: ${paidInvoice.id} — Paid: ${paidInvoice.paid}`);
    Logger.success(`Status: ${deliveredOrder.status}`);
  }

  /**
   * Prints a summary of all lists in the system
   */
  public printSystemSummary(): void {
    Logger.section("SYSTEM LISTS SUMMARY");

    const requisitions = this.shippingOffice.getAllRequisitions();
    Logger.listContents(
      "Requisitions",
      requisitions.map((r) => `${r.id} — by ${r.requestedBy}`)
    );

    const rfqs = this.buyerAgent.getAllRFQs();
    Logger.listContents(
      "Requests for Quote (RFQs)",
      rfqs.map((r) => `${r.id} — needsReview: ${r.needsReview}`)
    );

    const quotes = this.seller.getAllQuotes();
    Logger.listContents(
      "Quotes",
      quotes.map((q) => `${q.id} — $${q.totalAmount.toFixed(2)}`)
    );

    const orders = this.seller.getAllOrders();
    Logger.listContents(
      "Orders (Seller view)",
      orders.map((o) => `${o.id} — ${o.status}`)
    );

    const invoices = this.receiveAgent.getAllInvoices();
    Logger.listContents(
      "Invoices",
      invoices.map((i) => `${i.id} — paid: ${i.paid}`)
    );

    const received = this.receiveAgent.getReceivedOrders();
    Logger.listContents(
      "Received Orders",
      received.map((o) => `${o.id} — ${o.status}`)
    );
  }
}
