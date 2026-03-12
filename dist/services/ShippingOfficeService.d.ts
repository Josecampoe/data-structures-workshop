import { IRequisition, IProduct } from "../models/types";
/**
 * Manages requisition creation and tracking for the Shipping Office.
 * Corresponds to the "Shipping Office" lane in the process diagram.
 */
export declare class ShippingOfficeService {
    private requisitionList;
    constructor();
    /**
     * Creates a new purchase requisition and adds it to the list
     */
    prepareRequisition(requestedBy: string, products: IProduct[]): IRequisition;
    /**
     * Returns all stored requisitions as an array
     */
    getAllRequisitions(): IRequisition[];
    /**
     * Returns the number of pending requisitions
     */
    getPendingCount(): number;
}
//# sourceMappingURL=ShippingOfficeService.d.ts.map