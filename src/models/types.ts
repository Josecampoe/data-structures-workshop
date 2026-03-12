/**
 * Possible statuses for a quote
 */
export enum QuoteStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  SENT = "SENT",
}

/**
 * Possible statuses for an order
 */
export enum OrderStatus {
  PENDING_REVIEW = "PENDING_REVIEW",
  ACCEPTABLE = "ACCEPTABLE",
  REJECTED = "REJECTED",
  IN_FULFILLMENT = "IN_FULFILLMENT",
  INVOICED = "INVOICED",
  DELIVERED = "DELIVERED",
  PAYMENT_RECEIVED = "PAYMENT_RECEIVED",
}

/**
 * Roles involved in the order process
 */
export enum ActorRole {
  SHIPPING_OFFICE = "SHIPPING_OFFICE",
  BUYER_AGENT = "BUYER_AGENT",
  SUPERVISOR = "SUPERVISOR",
  SELLER = "SELLER",
  RECEIVE_AGENT = "RECEIVE_AGENT",
}

/**
 * Represents a product item in a requisition or order
 */
export interface IProduct {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

/**
 * Represents a purchase requisition from the shipping office
 */
export interface IRequisition {
  id: string;
  createdAt: Date;
  products: IProduct[];
  requestedBy: string;
}

/**
 * Represents a Request for Quote (RFQ)
 */
export interface IRequestForQuote {
  id: string;
  requisitionId: string;
  createdAt: Date;
  needsReview: boolean;
  products: IProduct[];
}

/**
 * Represents a quote prepared by the seller
 */
export interface IQuote {
  id: string;
  rfqId: string;
  createdAt: Date;
  products: IProduct[];
  totalAmount: number;
  status: QuoteStatus;
  notes?: string;
}

/**
 * Represents a purchase order
 */
export interface IOrder {
  id: string;
  quoteId: string;
  createdAt: Date;
  products: IProduct[];
  totalAmount: number;
  status: OrderStatus;
  invoiceId?: string;
}

/**
 * Represents an invoice
 */
export interface IInvoice {
  id: string;
  orderId: string;
  issuedAt: Date;
  totalAmount: number;
  paid: boolean;
}
