function createChessboardGraph(){
    const adjacencyList = {};
    const size = 8;
    
    const knightMoves = [
        [-2,-1],[-2,1],[-1,2],[-1,-2],
        [2,-1],[1,-2],[1,2],[2,1]
    ];
    for(let x = 0; x < size; x++){
        for(let y = 0; y < size; y++){
            //nodes
            const node = `${x},${y}`;
            adjacencyList[node] = [];
                for (let [dx,dy] of knightMoves){
                    
                    let nx = x + dx;
                    let ny = y + dy;
                    if(nx >= 0 && nx < size && ny >= 0 && ny < size){
                        //edges
                    adjacencyList[node].push(`${nx},${ny}`);
                }
            }
        }
    }   return adjacencyList;
}

const chessBoard = createChessboardGraph();

function knightMoves(chessBoard, start, end){
    //BFS structure
    const visited = new Set();
    const queue = [];
    const parent = {};

    visited.add(start);
    queue.push(start);
    parent[start] = null;

    while(queue.length){
        const node = queue.shift();
        if(node === end){
            const path = [];
            let current = end;
            
            while(current !== null){
                path.push(current);
                current = parent[current];
            }   let steps = path.length - 1;
                path.reverse();
             return "You made it in: "+steps+" steps. Here is your path: "+ JSON.stringify(path);
        }
            for(let neighbor of chessBoard[node]){
            if(!visited.has(neighbor)){
                visited.add(neighbor);
                queue.push(neighbor);
                parent[neighbor] = node;
            }
        }
    }
    return false;
}

console.log(knightMoves(chessBoard, '0,0', '3,4'));