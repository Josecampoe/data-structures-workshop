import { ListNode } from "./ListNode";

/**
 * Generic Singly Linked List implementation
 * @template T - The type of elements stored in the list
 */
export class LinkedList<T> {
  private head: ListNode<T> | null;
  private size: number;

  constructor() {
    this.head = null;
    this.size = 0;
  }

  /**
   * Adds an element at the end of the list
   */
  public append(data: T): void {
    const newNode = new ListNode<T>(data);

    if (!this.head) {
      this.head = newNode;
    } else {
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
  public prepend(data: T): void {
    const newNode = new ListNode<T>(data);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  /**
   * Removes and returns the first element matching the predicate
   */
  public remove(predicate: (data: T) => boolean): T | null {
    if (!this.head) return null;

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
  public find(predicate: (data: T) => boolean): T | null {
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
  public toArray(): T[] {
    const result: T[] = [];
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
  public filter(predicate: (data: T) => boolean): T[] {
    return this.toArray().filter(predicate);
  }

  /**
   * Returns the number of elements in the list
   */
  public getSize(): number {
    return this.size;
  }

  /**
   * Checks whether the list is empty
   */
  public isEmpty(): boolean {
    return this.size === 0;
  }

  /**
   * Removes all elements from the list
   */
  public clear(): void {
    this.head = null;
    this.size = 0;
  }

  /**
   * Displays the list contents as a string
   */
  public toString(formatter?: (data: T) => string): string {
    const items = this.toArray().map((item) =>
      formatter ? formatter(item) : String(item)
    );
    return `[${items.join(" -> ")}]`;
  }
}
