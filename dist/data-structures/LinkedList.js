"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkedList = void 0;
const ListNode_1 = require("./ListNode");
/**
 * Generic Singly Linked List implementation
 * @template T - The type of elements stored in the list
 */
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
    /**
     * Adds an element at the end of the list
     */
    append(data) {
        const newNode = new ListNode_1.ListNode(data);
        if (!this.head) {
            this.head = newNode;
        }
        else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }
    /**
     * Adds an element at the beginning of the list
     */
    prepend(data) {
        const newNode = new ListNode_1.ListNode(data);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }
    /**
     * Removes and returns the first element matching the predicate
     */
    remove(predicate) {
        if (!this.head)
            return null;
        if (predicate(this.head.data)) {
            const removed = this.head.data;
            this.head = this.head.next;
            this.size--;
            return removed;
        }
        let current = this.head;
        while (current.next !== null) {
            if (predicate(current.next.data)) {
                const removed = current.next.data;
                current.next = current.next.next;
                this.size--;
                return removed;
            }
            current = current.next;
        }
        return null;
    }
    /**
     * Finds the first element matching the predicate
     */
    find(predicate) {
        let current = this.head;
        while (current !== null) {
            if (predicate(current.data)) {
                return current.data;
            }
            current = current.next;
        }
        return null;
    }
    /**
     * Returns all elements as an array
     */
    toArray() {
        const result = [];
        let current = this.head;
        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }
    /**
     * Filters elements matching the predicate
     */
    filter(predicate) {
        return this.toArray().filter(predicate);
    }
    /**
     * Returns the number of elements in the list
     */
    getSize() {
        return this.size;
    }
    /**
     * Checks whether the list is empty
     */
    isEmpty() {
        return this.size === 0;
    }
    /**
     * Removes all elements from the list
     */
    clear() {
        this.head = null;
        this.size = 0;
    }
    /**
     * Displays the list contents as a string
     */
    toString(formatter) {
        const items = this.toArray().map((item) => formatter ? formatter(item) : String(item));
        return `[${items.join(" -> ")}]`;
    }
}
exports.LinkedList = LinkedList;
//# sourceMappingURL=LinkedList.js.map