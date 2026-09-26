# System Design

This folder contains system design implementations and notes.

## Navigation

- [LRU Cache](#lru-cache)
- [Back to Concepts](../README.md)
- [Back to Root README](../../../README.md)

## LRU Cache

Path: `src/Concepts/SystemDesign/LRUCache/index.js`

LRU Cache implementation using a `Map` for O(1) lookups and a doubly linked list for O(1) insertion, deletion, and recency updates.

This implementation supports:

- `put(key, value)` to insert or update entries
- `get(key)` to fetch an entry and mark it as recently used
- automatic eviction of the least recently used item when capacity is reached

![LRU Cache](LRUCache/lruCache.png)

Run:

```bash
node src/Concepts/SystemDesign/LRUCache/index.js
```
