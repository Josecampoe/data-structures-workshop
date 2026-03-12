"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShippingOfficeService = void 0;
const LinkedList_1 = require("../data-structures/LinkedList");
const IdGenerator_1 = require("../utils/IdGenerator");
const Logger_1 = require("../utils/Logger");
/**
 * Manages requisition creation and tracking for the Shipping Office.
 * Corresponds to the "Shipping Office" lane in the process diagram.
 */
class ShippingOfficeService {
    constructor() {
        this.requisitionList = new LinkedList_1.LinkedList();
    }
    /**
     * Creates a new purchase requisition and adds it to the list
     */
    prepareRequisition(requestedBy, products) {
        Logger_1.Logger.step("SHIPPING OFFICE", "Preparing requisition");
        const requisition = {
            id: IdGenerator_1.IdGenerator.generate("REQ"),
            createdAt: new Date(),
            products,
            requestedBy,
        };
        this.requisitionList.append(requisition);
        Logger_1.Logger.info(`Requisition created: ${requisition.id}`);
        Logger_1.Logger.info(`Products requested: ${products.length}`);
        Logger_1.Logger.listContents("Requisition list", this.requisitionList.toArray().map(r => r.id));
        return requisition;
    }
    /**
     * Returns all stored requisitions as an array
     */
    getAllRequisitions() {
        return this.requisitionList.toArray();
    }
    /**
     * Returns the number of pending requisitions
     */
    getPendingCount() {
        return this.requisitionList.getSize();
    }
}
exports.ShippingOfficeService = ShippingOfficeService;
//# sourceMappingURL=ShippingOfficeService.js.map