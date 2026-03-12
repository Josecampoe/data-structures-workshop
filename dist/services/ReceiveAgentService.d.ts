import { IOrder, IInvoice } from "../models/types";
/**
 * Handles invoice preparation, payment reception, and product reception.
 * Corresponds to the "Receive Agent" lane in the process diagram.
 */
export declare class ReceiveAgentService {
    private invoiceList;
    private receivedOrderList;
    constructor();
    /**
     * Prepares an invoice for a fulfilled order
     */
    prepareOrderInvoice(order: IOrder): IInvoice;
    /**
     * Records payment received from the customer
     */
    receivePaymentFromCustomer(invoice: IInvoice): IInvoice;
    /**
     * Records that the ordered product has been physically received
     */
    receiveOrderedProduct(order: IOrder): IOrder;
    /**
     * Returns all invoices
     */
    getAllInvoices(): IInvoice[];
    /**
     * Returns all received orders
     */
    getReceivedOrders(): IOrder[];
}
//# sourceMappingURL=ReceiveAgentService.d.ts.map