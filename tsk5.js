const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

var startArr = [];
var endArr = [];
var profitArr = [];
var totalJobs = 0;
var currentJob = 0;

function sortJobsByEndTime(startArr, endArr, profitArr, n) {
    var i, j, tempStart, tempEnd, tempProfit;

    for (i = 0; i < n - 1; i = i + 1) {
        for (j = 0; j < n - i - 1; j = j + 1) {
            if (endArr[j] > endArr[j + 1]) {
                tempEnd = endArr[j];
                endArr[j] = endArr[j + 1];
                endArr[j + 1] = tempEnd;

                tempStart = startArr[j];
                startArr[j] = startArr[j + 1];
                startArr[j + 1] = tempStart;

                tempProfit = profitArr[j];
                profitArr[j] = profitArr[j + 1];
                profitArr[j + 1] = tempProfit;
            }
        }
    }
}

function findLastCompatibleJob(endArr, startArr, index) {
    var low = 0;
    var high = index - 1;
    var result = -1;

    while (low <= high) {
        var mid = Math.floor((low + high) / 2);

        if (endArr[mid] <= startArr[index]) {
            result = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return result;
}

function maxProfitJobScheduling(startArr, endArr, profitArr, n) {
    sortJobsByEndTime(startArr, endArr, profitArr, n);

    var dp = [];
    dp[0] = profitArr[0];

    var i;
    for (i = 1; i < n; i = i + 1) {
        var includeProfit = profitArr[i];
        var lastIndex = findLastCompatibleJob(endArr, startArr, i);

        if (lastIndex !== -1) {
            includeProfit = includeProfit + dp[lastIndex];
        }

        var excludeProfit = dp[i - 1];

        if (includeProfit > excludeProfit) {
            dp[i] = includeProfit;
        } else {
            dp[i] = excludeProfit;
        }
    }

    return dp[n - 1];
}

rl.question("Kitni jobs hain? ", function (answer) {
    totalJobs = parseInt(answer);
    askJobDetails();
});

function askJobDetails() {
    if (currentJob < totalJobs) {
        rl.question("Job " + (currentJob + 1) + " ka Start Time: ", function (startAns) {
            startArr[currentJob] = parseInt(startAns);

            rl.question("Job " + (currentJob + 1) + " ka End Time: ", function (endAns) {
                endArr[currentJob] = parseInt(endAns);

                rl.question("Job " + (currentJob + 1) + " ka Profit: ", function (profitAns) {
                    profitArr[currentJob] = parseInt(profitAns);

                    currentJob = currentJob + 1;
                    askJobDetails();
                });
            });
        });
    } else {
        var answer = maxProfitJobScheduling(startArr, endArr, profitArr, totalJobs);
        console.log("\nMaximum Profit possible = " + answer);
        rl.close();
    }
}