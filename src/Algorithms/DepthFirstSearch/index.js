const graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [],
    'E': ['F'],
    'F': []
}

// DFS using stack
function dfsUsingStack(graph, node){
    const visited = new Set();
    let stack = [node];
    while(stack.length > 0){
        const node = stack.pop();
        if(visited.has(node)) continue;
        
        visited.add(node);
        console.log("Visited", node);

        for(let i=0; i< graph[node].length;i++){
            const neighbour = graph[node][i];
            if(!visited.has(neighbour))
                stack.push(neighbour)
        }
    }
}

// DFS using recursion
function dfs(graph, node, visited = new Set()){
    if(visited.has(node)) return;
   
    visited.add(node);
    console.log("Visited", node);
    for(let i=0; i< graph[node].length;i++){
           const neighbour = graph[node][i];
           console.log("Visiting neighbour",neighbour)
            if(!visited.has(neighbour))
               dfs(graph, neighbour, visited)
    }
}


dfsUsingStack(graph, "A")
console.log("-------------------------")
dfs(graph,"A")