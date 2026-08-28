const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

var data = [];
var k;
var iterations = 5;

rl.question("Paste your dataset:\n", function(input) {

    var lines = input.trim().split("\n");

    // First line = number of data points
    var numberOfPoints = Number(lines[0]);

    // Dataset read karna
    for (var i = 1; i <= numberOfPoints; i++) {

        var parts = lines[i].trim().split(" ");

        var point = {
            name: parts[0],
            x: Number(parts[1]),
            y: Number(parts[2])
        };

        data[data.length] = point;
    }

    // Last line = number of clusters
    k = Number(lines[numberOfPoints + 1]);

    // Initial centroids
    var centroids = [];

    for (var i = 0; i < k; i++) {

        centroids[i] = {
            x: data[i].x,
            y: data[i].y
        };
    }

    // K-Means
    for (var iteration = 0; iteration < iterations; iteration++) {

        // STEP 1: Nearest centroid find karo
        for (var i = 0; i < data.length; i++) {

            var nearestCluster = 0;

            var dx = data[i].x - centroids[0].x;
            var dy = data[i].y - centroids[0].y;

            var minimumDistance =
                dx * dx + dy * dy;

            for (var j = 1; j < k; j++) {

                var dx = data[i].x - centroids[j].x;
                var dy = data[i].y - centroids[j].y;

                var currentDistance =
                    dx * dx + dy * dy;

                if (currentDistance < minimumDistance) {

                    minimumDistance = currentDistance;
                    nearestCluster = j;
                }
            }

            data[i].cluster = nearestCluster;
        }

        // STEP 2: Sum aur count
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

            sumX[cluster] =
                sumX[cluster] + data[i].x;

            sumY[cluster] =
                sumY[cluster] + data[i].y;

            count[cluster]++;
        }

        // STEP 3: New centroids
        for (var i = 0; i < k; i++) {

            if (count[i] > 0) {

                centroids[i].x =
                    sumX[i] / count[i];

                centroids[i].y =
                    sumY[i] / count[i];
            }
        }
    }

    // OUTPUT
    console.log("\nFinal Clusters:");

    for (var i = 0; i < k; i++) {

        console.log("\nCluster " + i + ":");

        for (var j = 0; j < data.length; j++) {

            if (data[j].cluster == i) {

                console.log(
                    data[j].name +
                    " (" +
                    data[j].x +
                    ", " +
                    data[j].y +
                    ")"
                );
            }
        }

        console.log(
            "Centroid = (" +
            centroids[i].x +
            ", " +
            centroids[i].y +
            ")"
        );
    }

    rl.close();
});