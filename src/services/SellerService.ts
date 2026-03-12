import { LinkedList } from "../data-structures/LinkedList";
import { IRequestForQuote, IQuote, IOrder, OrderStatus, QuoteStatus } from "../models/types";
import { IdGenerator } from "../utils/IdGenerator";
import { Logger } from "../utils/Logger";

/**
 * Manages quote preparation, order review, and fulfillment for the Seller.
 * Corresponds to the "Seller" lane in the process diagram.
 */
export class SellerService {
  private quoteList: LinkedList<IQuote>;
  private orderList: LinkedList<IOrder>;

  constructor() {
    this.quoteList = new LinkedList<IQuote>();
    this.orderList = new LinkedList<IOrder>();
  }

  /**
   * Reviews an incoming RFQ and decides whether to quote or not.
   * Business rule: quotes when there are 2 or more products.
   */
  public reviewQuotationRequest(rfq: IRequestForQuote): boolean {
    Logger.step("SELLER", `Reviewing quotation request for RFQ ${rfq.id}`);
    const willQuote = rfq.products.length >= 2;
    Logger.info(`Decision to quote: ${willQuote}`);
    return willQuote;
  }

  /**
   * Prepares an actual quote based on the RFQ
   */
  public prepareActualQuote(rfq: IRequestForQuote): IQuote {
    Logger.step("SELLER", `Preparing actual quote for RFQ ${rfq.id}`);

    const totalAmount = rfq.products.reduce(
      (sum, p) => sum + p.unitPrice * p.quantity,
      0
    );

    const quote: IQuote = {
      id: IdGenerator.generate("QTE"),
      rfqId: rfq.id,
      createdAt: new Date(),
      products: rfq.products,
      totalAmount,
      status: QuoteStatus.SENT,
    };

    this.quoteList.append(quote);

    Logger.info(`Quote created: ${quote.id}`);
    Logger.info(`Total amount: $${totalAmount.toFixed(2)}`);
    Logger.listContents("Quote list", this.quoteList.toArray().map(q => q.id));

    return quote;
  }

  /**
   * Reviews an incoming order and marks it as acceptable or rejected.
   * Business rule: accepts orders with total amount above $100.
   */
  public reviewOrder(order: IOrder): boolean {
    Logger.step("SELLER", `Reviewing order ${order.id}`);
    const isAcceptable = order.totalAmount > 100;

    const updated = this.orderList.find((o) => o.id === order.id);
    if (updated) {
      updated.status = isAcceptable
        ? OrderStatus.ACCEPTABLE
        : OrderStatus.REJECTED;
    }

    Logger.info(
      `Order ${order.id}: ${isAcceptable ? "ACCEPTABLE" : "REJECTED"}`
    );
    return isAcceptable;
  }

  /**
   * Fulfills an accepted order
   */
  public fulfillOrder(order: IOrder): IOrder {
    Logger.step("SELLER", `Fulfilling order ${order.id}`);

    order.status = OrderStatus.IN_FULFILLMENT;
    this.orderList.append(order);

    Logger.success(`Order ${order.id} is being fulfilled`);
    Logger.listContents("Order list", this.orderList.toArray().map(o => o.id));

    return order;
  }

  /**
   * Returns all quotes stored in the list
   */
  public getAllQuotes(): IQuote[] {
    return this.quoteList.toArray();
  }

  /**
   * Returns all orders stored in the list
   */
  public getAllOrders(): IOrder[] {
    return this.orderList.toArray();
  }
}
