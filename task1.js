const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter a word: ", function (word) {

    let left = 0;
    let right = word.length - 1;
    let isPalindrome = true;
    while (left < right) {
        let leftCode = word.charCodeAt(left);
        let rightCode = word.charCodeAt(right);
        if (leftCode >= 65 && leftCode <= 90) {
            leftCode += 32;
        }
        if (rightCode >= 65 && rightCode <= 90) {
            rightCode += 32;
        }
        if (leftCode !== rightCode) {
            isPalindrome = false;
            break;
        }
        left++;
        right--;
    }
    if (isPalindrome) {
        console.log(word+" is a palindrome");
    } else {
        console.log(word+" is not a palindrome");
    }
    rl.close();
});