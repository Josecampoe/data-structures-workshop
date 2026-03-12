/**
 * Generic Singly Linked List implementation
 * @template T - The type of elements stored in the list
 */
export declare class LinkedList<T> {
    private head;
    private size;
    constructor();
    /**
     * Adds an element at the end of the list
     */
    append(data: T): void;
    /**
     * Adds an element at the beginning of the list
     */
    prepend(data: T): void;
    /**
     * Removes and returns the first element matching the predicate
     */
    remove(predicate: (data: T) => boolean): T | null;
    /**
     * Finds the first element matching the predicate
     */
    find(predicate: (data: T) => boolean): T | null;
    /**
     * Returns all elements as an array
     */
    toArray(): T[];
    /**
     * Filters elements matching the predicate
     */
    filter(predicate: (data: T) => boolean): T[];
    /**
     * Returns the number of elements in the list
     */
    getSize(): number;
    /**
     * Checks whether the list is empty
     */
    isEmpty(): boolean;
    /**
     * Removes all elements from the list
     */
    clear(): void;
    /**
     * Displays the list contents as a string
     */
    toString(formatter?: (data: T) => string): string;
}
//# sourceMappingURL=LinkedList.d.ts.map