const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter number of tasks: ", function(answer) {

    let n = Number(answer);

    if (n < 1) {
        console.log("Invalid number.");
        rl.close();
        return;
    }

    let tasks = new Array(n);
    let slots = new Array(n);
    let schedule = new Array(n);
    let usedSlots = new Array(n);

    function askTasks(i) {

        if (i === n) {
            askSlots(0);
            return;
        }

        rl.question("Enter task " + (i + 1) + ": ", function(task) {
            tasks[i] = task;
            schedule[i] = -1;
            usedSlots[i] = false;

            askTasks(i + 1);
        });
    }

    function askSlots(i) {

        if (i === n) {
            start();
            return;
        }

        rl.question("Enter slot " + (i + 1) + ": ", function(slot) {
            slots[i] = slot;
            askSlots(i + 1);
        });
    }

    function solve(task) {

        if (task === n) {
            return true;
        }

        for (let slot = 0; slot < n; slot++) {

            if (usedSlots[slot] === false) {

                schedule[task] = slot;
                usedSlots[slot] = true;

                if (solve(task + 1)) {
                    return true;
                }

                schedule[task] = -1;
                usedSlots[slot] = false;
            }
        }

        return false;
    }

    function start() {

        if (solve(0)) {

            console.log("\nSchedule:");

            for (let i = 0; i < n; i++) {
                console.log(
                    tasks[i] + " -> " + slots[schedule[i]]
                );
            }

        } else {
            console.log("No valid schedule found.");
        }

        rl.close();
    }

    askTasks(0);
});