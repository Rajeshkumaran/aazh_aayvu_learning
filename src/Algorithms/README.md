# Algorithms

This folder contains algorithm implementations and notes.

## Navigation

- [Binary Search](#binary-search)
- [Back to Root README](../../README.md)

## Binary Search

Path: `src/Algorithms/BinarySearch/index.js`

Binary Search example that compares a linear scan with binary search on a sorted array.

This implementation demonstrates:

- `linearSearch(arr, element)` with `O(N)` time complexity
- `binarySearch(arr, element)` with `O(log N)` time complexity on sorted input
- a simple example using `element = 11`

Binary search only works correctly when the input array is already sorted.

Example input:

```js
let arr = [1, 2, 3, 5, 6, 7, 9, 11, 13];
let element = 11;
```

Expected output:

```bash
true // Linear search output
true // Binary search output
```

![Binary Search](BinarySearch/BinarySearch.png)

Run:

```bash
node src/Algorithms/BinarySearch/index.js
```
