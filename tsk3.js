
var nodes = ["S", "A", "C", "B", "T"];
var n = 5;
var capacity = [
    [ 0,10, 8, 0, 0 ], 
    [ 0, 0, 0, 4, 0 ], 
    [ 0, 0, 0, 8, 0 ], 
    [ 0, 0, 0, 0,10 ], 
    [ 0, 0, 0, 0, 0 ] 
];
var residual = [];
for (var i = 0; i < n; i++) {
    residual[i] = [];
    for (var j = 0; j < n; j++) {
        residual[i][j] = capacity[i][j];
    }
}
var source = 0; 
var sink = 4;   
var maxFlow = 0;
while (true) {

    var visited = [];
    var parent = [];
    for (var i = 0; i < n; i++) {

        visited[i] = false;
        parent[i] = -1;
    }
    var queue = [];
    var front = 0;
    var rear = 0;
    queue[rear] = source;
    rear++;
    visited[source] = true;
    while (front < rear) {
        var current = queue[front];
        front++;
        for (var next = 0; next < n; next++) {
            if (
                residual[current][next] > 0 &&
                visited[next] == false
            ) {
           visited[next] = true;
            parent[next] = current;
                queue[rear] = next;
                rear++;
            }
        }
    }
    if (visited[sink] == false) {
        break;
    }
 var bottleneck = 999999;
 var current = sink;
    while (current != source) {
        var previous = parent[current];
        if (residual[previous][current] < bottleneck) {
            bottleneck =
                residual[previous][current];
        }
        current = previous;
    }
    var path = [];
    current = sink;
    while (current != -1) {
        path[path.length] = nodes[current];

        if (current == source) {
            break;
        }
        current = parent[current];
    }
    console.log("\nAugmenting Path:");
    for (var i = path.length - 1; i >= 0; i--) {
        console.log(path[i]);
    }
    console.log("Bottleneck = " + bottleneck );
    current = sink;
    while (current != source) {

        var previous = parent[current];
        residual[previous][current] =
            residual[previous][current]
            - bottleneck;
        residual[current][previous] =
            residual[current][previous]
            + bottleneck;
        current = previous;
    }
    maxFlow = maxFlow + bottleneck;
    console.log(
        "Current Flow = " + maxFlow
    );
}
console.log( "\nMaximum Flow = " + maxFlow);
