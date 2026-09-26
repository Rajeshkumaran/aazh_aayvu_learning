class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

export default class Queue {
  constructor() {
    this.front = null;
    this.rear = null;
    this.size = 0;
  }

  isEmpty() {
    return this.size == 0;
  }

  enqueue(value) {
    const node = new Node(value);
    if (this.isEmpty()) {
      this.front = node;
      this.rear = node;
    } else {
      this.rear.next = node;
      this.rear = node;
    }
    this.size++;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log('Queue is empty');
    } else {
      const value = this.front.value;
      this.front = this.front.next;
      this.size--;
      if (this.front == null) this.rear = null;
      return value;
    }
  }

  peek() {
    if (this.isEmpty()) {
      return;
    }
    return this.front.value;
  }
}


