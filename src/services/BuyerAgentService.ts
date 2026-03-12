import { LinkedList } from "../data-structures/LinkedList";
import { IRequisition, IRequestForQuote } from "../models/types";
import { IdGenerator } from "../utils/IdGenerator";
import { Logger } from "../utils/Logger";

/**
 * Handles RFQ preparation and review routing for the Buyer Agent.
 * Corresponds to the "Buyer Agent" lane in the process diagram.
 */
export class BuyerAgentService {
  private rfqList: LinkedList<IRequestForQuote>;

  constructor() {
    this.rfqList = new LinkedList<IRequestForQuote>();
  }

  /**
   * Prepares a Request for Quote from a requisition.
   * Decides if it needs supervisor review based on total estimated value.
   */
  public prepareRFQ(
    requisition: IRequisition,
    needsReview: boolean
  ): IRequestForQuote {
    Logger.step("BUYER AGENT", "Preparing Request for Quote (RFQ)");

    const rfq: IRequestForQuote = {
      id: IdGenerator.generate("RFQ"),
      requisitionId: requisition.id,
      createdAt: new Date(),
      needsReview,
      products: requisition.products,
    };

    this.rfqList.append(rfq);

    Logger.info(`RFQ created: ${rfq.id}`);
    Logger.info(`Needs supervisor review: ${needsReview}`);
    Logger.listContents("RFQ list", this.rfqList.toArray().map(r => r.id));

    return rfq;
  }

  /**
   * Simulates reviewing the actual quote received from the seller.
   * Returns true if the quote is acceptable, false otherwise.
   */
  public reviewActualQuote(quoteId: string, totalAmount: number): boolean {
    Logger.step("BUYER AGENT", `Reviewing actual quote ${quoteId}`);
    // Business rule: accept quotes below 10,000
    const isAcceptable = totalAmount < 10_000;
    Logger.info(
      `Quote amount: $${totalAmount} — ${isAcceptable ? "ACCEPTABLE" : "NOT ACCEPTABLE"}`
    );
    return isAcceptable;
  }

  /**
   * Returns all RFQs created by this agent
   */
  public getAllRFQs(): IRequestForQuote[] {
    return this.rfqList.toArray();
  }
}
