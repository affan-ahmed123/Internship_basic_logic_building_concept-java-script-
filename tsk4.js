function fibRecursive(n) {
  if (n < 0) {
    console.log("Error: n cannot be negative");
    return -1;
  }

  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }

  return fibRecursive(n - 1) + fibRecursive(n - 2);
}
function fibMemo(n, cache) {
  if (n < 0) {
    console.log("Error: n cannot be negative");
    return -1;
  }
  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  if (cache[n] !== undefined) {
    return cache[n];
  }
  var leftPart = fibMemo(n - 1, cache);
  var rightPart = fibMemo(n - 2, cache);
  var answer = leftPart + rightPart;
  cache[n] = answer;
  return answer;
}
function fibBottomUp(n) {
  if (n < 0) {
    console.log("Error: n cannot be negative");
    return -1;
  }
  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  var prev2 = 0;
  var prev1 = 1;
  var current = 0;

  var i = 2;
  while (i <= n) {
    current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
    i = i + 1;
  }
  return current;
}
var n = 10;
console.log("Recursive: fib(" + n + ") = " + fibRecursive(n));
console.log("Memoized: fib(" + n + ") = " + fibMemo(n, {}));
console.log("Bottom-up: fib(" + n + ") = " + fibBottomUp(n));