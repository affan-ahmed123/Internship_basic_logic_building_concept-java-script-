const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let variable=[];
let colors=[];
let numberofpeople;
let constraint[];
let numberofcolors;
rl.question("enter a number of people:",function(answer){
    numberofpeople=Number(answer);
    askpeople(0);

});
function askpeople(index){
    if(index==numberofpeople){
          askNumberOfColors();
          return;
    }
    rl.question(
        "Enter person " + (index + 1) + ": ",function(answer){
            varibale[index]=answer;
            askpeople(index+1);

        }
    )
}
function askNumberOfColors(){
    rl.question(
       "enter number od colors:",function(answer){
        numberofcolors=Number(answer);
        askColors();
       } 
    )
};
function askColors(index){
    if(index==numberofcolors){
       createDomian();
       return; 
    }
     rl.question(
        "Enter color " + (index + 1) + ": ",
        function(answer) {
            colors[index] = answer;
            askColors(index + 1);
        }
    );
}
function createDomains(){
    for(let i=0;i<variables.length;i++){
        let person=variables[i];
        domain[person]=[];
    
    for(let j=0;j<colors.length;j++){
        domain[person][j]=color[i];

    }
}
asknumberofconstraint();
}
function asknumberofconstraint(){
    rl.question(" enter  number of constraints:",function(answer){
        let numberofconstarints=answer;
        askcontarints();
    })
   function askNumberOfConstraints() {
    rl.question(
        "Enter number of constraints: ",
        function(answer) {
            numberOfConstraints = Number(answer);
            askConstraints(0);
        }
    );
}
function askConstraints(index) {
    if (index == numberOfConstraints) {
        startSolver();
        return;
    }
    console.log("\nConstraint " + (index + 1));
    rl.question(
        "Enter first person: ",
        function(person1) {
            rl.question(
                "Enter second person: ",
                function(person2) {
                    constraints[index] = [];
                    constraints[index][0] = person1;
                    constraints[index][1] = person2;
                    askConstraints(index + 1);
                }
            );
        }
    );
}
function isValid(person, color) {
    for (let i = 0; i < constraints.length; i++) {
        let person1 = constraints[i][0];
        let person2 = constraints[i][1];
        if (person == person1) {
            if (assignment[person2] != undefined) {
              if (assignment[person2] == color) {
                    return false;
                }
            }
        }
        if (person == person2) {

            if (assignment[person1] != undefined) {

                if (assignment[person1] == color) {

                    return false;
                }
            }
        }
    }
    return true;
}
function solve(index) {
    if (index == variables.length) {
        return true;
    }
    let person = variables[index];
    for (let i = 0; i < domain[person].length; i++) {
        let color = domain[person][i];
        if (isValid(person, color)) {
            assignment[person] = color;
            if (solve(index + 1)) {

                return true;
            }
            assignment[person] = undefined;
        }
    }
    return false;
}
function startSolver() {

    let result = solve(0);
    console.log("\n====================");
    if (result == true) {
        console.log("Solution:");
        for (let i = 0; i < variables.length; i++) {
            let person = variables[i];
            console.log(
                person + " = " + assignment[person]
            );
        }

    } else {

        console.log("No solution found.");
    }

    rl.close();
};