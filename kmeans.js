const fs = require("fs");

var filePath = process.argv[2];

if (!filePath) {
    console.log("Error: Dataset file ka path do.");
    console.log("Example: node kmeans.js large_dataset.txt");
    process.exit(1);
}

var input = fs.readFileSync(filePath, "utf8");

function manualTrim(str) {
    var start = 0;
    var end = str.length - 1;

    while (start <= end && (str[start] === ' ' || str[start] === '\n' || str[start] === '\r' || str[start] === '\t')) {
        start++;
    }
    while (end >= start && (str[end] === ' ' || str[end] === '\n' || str[end] === '\r' || str[end] === '\t')) {
        end--;
    }

    var result = "";
    for (var i = start; i <= end; i++) {
        result += str[i];
    }
    return result;
}

function manualSplit(str, delimiter) {
    var result = [];
    var current = "";

    for (var i = 0; i < str.length; i++) {
        var char = str[i];
        if (char === delimiter) {
            if (current.length > 0) {
                result[result.length] = current;
                current = "";
            }
        } else if (char !== '\r') {
            current += char;
        }
    }
    if (current.length > 0) {
        result[result.length] = current;
    }
    return result;
}

var cleanInput = manualTrim(input);
var lines = manualSplit(cleanInput, '\n');

var data = [];
var k;
var iterations = 5;

var numberOfPoints = Number(lines[0]);

for (var i = 1; i <= numberOfPoints; i++) {
    var lineStr = manualTrim(lines[i]);
    var parts = manualSplit(lineStr, ' ');

    var point = {
        name: parts[0],
        x: Number(parts[1]),
        y: Number(parts[2])
    };

    data[data.length] = point;
}

k = Number(lines[numberOfPoints + 1]);
var centroids = [];

for (var i = 0; i < k; i++) {
    centroids[i] = {
        x: data[i].x,
        y: data[i].y
    };
}

for (var iteration = 0; iteration < iterations; iteration++) {
    for (var i = 0; i < data.length; i++) {
        var nearestCluster = 0;

        var dx = data[i].x - centroids[0].x;
        var dy = data[i].y - centroids[0].y;
        var minimumDistance = dx * dx + dy * dy;

        for (var j = 1; j < k; j++) {
            dx = data[i].x - centroids[j].x;
            dy = data[i].y - centroids[j].y;
            var currentDistance = dx * dx + dy * dy;

            if (currentDistance < minimumDistance) {
                minimumDistance = currentDistance;
                nearestCluster = j;
            }
        }
        data[i].cluster = nearestCluster;
    }

    var sumX = [];
    var sumY = [];
    var count = [];

    for (var i = 0; i < k; i++) {
        sumX[i] = 0;
        sumY[i] = 0;
        count[i] = 0;
    }

    for (var i = 0; i < data.length; i++) {
        var cluster = data[i].cluster;
        sumX[cluster] = sumX[cluster] + data[i].x;
        sumY[cluster] = sumY[cluster] + data[i].y;
        count[cluster]++;
    }

    for (var i = 0; i < k; i++) {
        if (count[i] > 0) {
            centroids[i].x = sumX[i] / count[i];
            centroids[i].y = sumY[i] / count[i];
        }
    }
}

console.log("\nFinal Clusters:");

for (var i = 0; i < k; i++) {
    console.log("\nCluster " + i + ":");

    for (var j = 0; j < data.length; j++) {
        if (data[j].cluster == i) {
            console.log(data[j].name + " (" + data[j].x + ", " + data[j].y + ")");
        }
    }

    console.log("Centroid = (" + centroids[i].x + ", " + centroids[i].y + ")");
}