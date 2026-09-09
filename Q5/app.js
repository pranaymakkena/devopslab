// Simple addition function used in CI/CD pipeline (Experiment 5)

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

console.log("Addition:    ", add(10, 20));       // 30
console.log("Subtraction: ", subtract(20, 10));  // 10

module.exports = { add, subtract };
