import { LinkedList } from "../data-structures/LinkedList";
import { IRequestForQuote } from "../models/types";
import { Logger } from "../utils/Logger";

/**
 * Evaluates and approves or rejects RFQs requiring supervision.
 * Corresponds to the "Supervisor" lane in the process diagram.
 */
export class SupervisorService {
  private evaluatedRFQList: LinkedList<{ rfqId: string; approved: boolean }>;

  constructor() {
    this.evaluatedRFQList = new LinkedList<{
      rfqId: string;
      approved: boolean;
    }>();
  }

  /**
   * Evaluates a quote request and decides to approve or reject.
   * Business rule: approves if the number of products is 5 or fewer.
   */
  public evaluateQuoteRequest(rfq: IRequestForQuote): boolean {
    Logger.step("SUPERVISOR", `Evaluating RFQ ${rfq.id}`);

    const approved = rfq.products.length <= 5;
    this.evaluatedRFQList.append({ rfqId: rfq.id, approved });

    if (approved) {
      Logger.success(`RFQ ${rfq.id} APPROVED for quoting`);
    } else {
      Logger.error(`RFQ ${rfq.id} REJECTED — too many product lines`);
    }

    Logger.listContents(
      "Evaluation list",
      this.evaluatedRFQList.toArray()
    );

    return approved;
  }

  /**
   * Returns the approval history list
   */
  public getEvaluationHistory(): { rfqId: string; approved: boolean }[] {
    return this.evaluatedRFQList.toArray();
  }
}
