/**
 * Generic Node class for linked list implementation
 * @template T - The type of data stored in the node
 */
export class ListNode<T> {
  public data: T;
  public next: ListNode<T> | null;

  constructor(data: T) {
    this.data = data;
    this.next = null;
  }
}
