import { LinkedList } from "../data-structures/LinkedList";
import { IOrder, IInvoice, OrderStatus } from "../models/types";
import { IdGenerator } from "../utils/IdGenerator";
import { Logger } from "../utils/Logger";

/**
 * Handles invoice preparation, payment reception, and product reception.
 * Corresponds to the "Receive Agent" lane in the process diagram.
 */
export class ReceiveAgentService {
  private invoiceList: LinkedList<IInvoice>;
  private receivedOrderList: LinkedList<IOrder>;

  constructor() {
    this.invoiceList = new LinkedList<IInvoice>();
    this.receivedOrderList = new LinkedList<IOrder>();
  }

  /**
   * Prepares an invoice for a fulfilled order
   */
  public prepareOrderInvoice(order: IOrder): IInvoice {
    Logger.step("RECEIVE AGENT", `Preparing invoice for order ${order.id}`);

    const invoice: IInvoice = {
      id: IdGenerator.generate("INV"),
      orderId: order.id,
      issuedAt: new Date(),
      totalAmount: order.totalAmount,
      paid: false,
    };

    this.invoiceList.append(invoice);
    order.status = OrderStatus.INVOICED;
    order.invoiceId = invoice.id;

    Logger.info(`Invoice created: ${invoice.id}`);
    Logger.info(`Amount due: $${invoice.totalAmount.toFixed(2)}`);
    Logger.listContents("Invoice list", this.invoiceList.toArray().map(i => i.id));

    return invoice;
  }

  /**
   * Records payment received from the customer
   */
  public receivePaymentFromCustomer(invoice: IInvoice): IInvoice {
    Logger.step(
      "RECEIVE AGENT",
      `Receiving payment for invoice ${invoice.id}`
    );

    const found = this.invoiceList.find((i) => i.id === invoice.id);
    if (found) {
      found.paid = true;
    }

    Logger.success(`Payment received for invoice ${invoice.id}`);
    return { ...invoice, paid: true };
  }

  /**
   * Records that the ordered product has been physically received
   */
  public receiveOrderedProduct(order: IOrder): IOrder {
    Logger.step(
      "RECEIVE AGENT",
      `Receiving ordered products for order ${order.id}`
    );

    order.status = OrderStatus.DELIVERED;
    this.receivedOrderList.append(order);

    Logger.success(`Products for order ${order.id} have been received`);
    Logger.listContents(
      "Received orders list",
      this.receivedOrderList.toArray().map((o) => o.id)
    );

    return order;
  }

  /**
   * Returns all invoices
   */
  public getAllInvoices(): IInvoice[] {
    return this.invoiceList.toArray();
  }

  /**
   * Returns all received orders
   */
  public getReceivedOrders(): IOrder[] {
    return this.receivedOrderList.toArray();
  }
}
