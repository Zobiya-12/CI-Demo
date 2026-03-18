const { add } = require('./utlis');
console.log("Running CI Test....");
if (add(2, 3) === 5) {
    console.log("Test Passed!");
    process.exit(0); // Exit with success code
} else {
    console.log("Test Failed!");
    process.exit(1); // Exit with failure code
}