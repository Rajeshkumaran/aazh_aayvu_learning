import Queue from '../../DataStructures/Queue/index.js'
const graph = {
    "A": ["B","C"],
    "B": ["D","E"],
    "C":["F","G"],
    "D": ["h","I","J"],
    "E": ["K"],
    "F": ["L"]
}

function bfs(graph, node){
    let q = new Queue();
    let visited = new Set();

    q.enqueue(node);

    while(q.size >0){

        const node = q.dequeue();

        console.log("Visiting node", node);

        for(let i=0;i<graph[node]?.length;i++){
            const friend = graph[node][i];
            if(!visited.has(friend)){
                visited.add(friend);
                q.enqueue(friend)
            }
        }

    }
}

bfs(graph,"A")