import { LinkedList } from "../data-structures/LinkedList";
import { IRequisition, IProduct } from "../models/types";
import { IdGenerator } from "../utils/IdGenerator";
import { Logger } from "../utils/Logger";

/**
 * Manages requisition creation and tracking for the Shipping Office.
 * Corresponds to the "Shipping Office" lane in the process diagram.
 */
export class ShippingOfficeService {
  private requisitionList: LinkedList<IRequisition>;

  constructor() {
    this.requisitionList = new LinkedList<IRequisition>();
  }

  /**
   * Creates a new purchase requisition and adds it to the list
   */
  public prepareRequisition(
    requestedBy: string,
    products: IProduct[]
  ): IRequisition {
    Logger.step("SHIPPING OFFICE", "Preparing requisition");

    const requisition: IRequisition = {
      id: IdGenerator.generate("REQ"),
      createdAt: new Date(),
      products,
      requestedBy,
    };

    this.requisitionList.append(requisition);

    Logger.info(`Requisition created: ${requisition.id}`);
    Logger.info(`Products requested: ${products.length}`);
    Logger.listContents("Requisition list", this.requisitionList.toArray().map(r => r.id));

    return requisition;
  }

  /**
   * Returns all stored requisitions as an array
   */
  public getAllRequisitions(): IRequisition[] {
    return this.requisitionList.toArray();
  }

  /**
   * Returns the number of pending requisitions
   */
  public getPendingCount(): number {
    return this.requisitionList.getSize();
  }
}
