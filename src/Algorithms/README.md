# Algorithms

This folder contains algorithm implementations and notes.

## Navigation

- [Binary Search](#binary-search)
- [Depth First Search](#depth-first-search)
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

## Depth First Search

Path: `src/Algorithms/DepthFirstSearch/index.js`

This example demonstrates Depth First Search (DFS) on a graph using:

- `dfsUsingStack(graph, node)` for iterative traversal with a stack
- `dfs(graph, node, visited)` for recursive traversal
- a `Set` to avoid visiting the same node more than once

Both implementations have `O(V + E)` time complexity and `O(V)` space
complexity, where `V` is the number of vertices and `E` is the number of
edges.

![Depth first search](DepthFirstSearch/dfs.png)

The stack implementation visits neighbors in reverse order because the most
recently added node is processed first. Both traversal orders are valid DFS
results.

Expected visited-node order:

```text
Stack:     A, C, F, B, E, D
Recursive: A, B, D, E, F, C
```

Run:

```bash
node src/Algorithms/DepthFirstSearch/index.js
```
