
function reset() {
    document.getElementById("numA").value = "";
    document.getElementById("numB").value = "";
    let results = document.querySelectorAll("p")
    results.forEach(p => p.innerText = p, innerText.split("=")[0]);
}
const firstNumberInput = document.getElementById("numA");
const secondNumberInput = document.getElementById("numB");

const aditionResult = document.getElementById("add");
const subtractionResult = document.getElementById("sub");
const multiplicationResult = document.getElementById("mul");
const divisionResult = document.getElementById("div");
const modulusResult = document.getElementById("mod");
const incrementAResult = document.getElementById("incA");
const incrementBResult = document.getElementById("incB");

const equalResult = document.getElementById('eq');
const notEqualResult = document.getElementById('neq');
const lessThanResult = document.getElementById('lt');
const greaterThanResult = document.getElementById('gt');
const lessEqualResult = document.getElementById('lte');
const greaterEqualResult = document.getElementById('gte');
// Assignment results
const addAssignResult = document.getElementById('addeq');
const subAssignResult = document.getElementById('subeq');
const mulAssignResult = document.getElementById('muleq');
const divAssignResult = document.getElementById('diveq');
const modAssignResult = document.getElementById('modeq');
// Function to perform calculations and update outputs
function calculate() {
    const a = parseFloat(firstNumberInput.value);
    const b = parseFloat(secondNumberInput.value);
    if (isNaN(a) || isNaN(b)) {
        alert("Please enter valid numbers!");
        return;
    }
    // Arithmetic operations
    aditionResult.textContent = "a + b = " + (a + b);
    subtractionResult.textContent = "a - b = " + (a - b);
    multiplicationResult.textContent = "a * b = " + (a * b);
    divisionResult.textContent = "a / b = " + (a / b).toFixed(2);
    modulusResult.textContent = "a % b = " + (a % b);
    incrementAResult.textContent = "++a = " + (a + 1);
    incrementBResult.textContent = "++b = " + (b + 1);
    // Comparison operations
    equalResult.textContent = "a == b = " + (a == b);
    notEqualResult.textContent = "a != b = " + (a != b);
    lessThanResult.textContent = "a < b = " + (a < b);
    greaterThanResult.textContent = "a > b = " + (a > b);
    lessEqualResult.textContent = "a <= b = " + (a <= b);
    greaterEqualResult.textContent = "a >= b = " + (a >= b);
    // Assignment operations (use temporary variable so original a is unchanged)
    let tempA = a, tempB = b;
    addAssignResult.textContent = "a += b = " + (tempA += tempB);
    tempA = a;
    subAssignResult.textContent = "a -= b = " + (tempA -= tempB);
    tempA = a;
    mulAssignResult.textContent = "a *= b = " + (tempA *= tempB);
    tempA = a;
    divAssignResult.textContent = "a /= b = " + (tempA /= tempB);
    tempA = a;
    modAssignResult.textContent = "a %= b = " + (tempA %= tempB);
}
// Clear function
function reset() {
    firstNumberInput.value = "";
    secondNumberInput.value = "";
    const allResults = document.querySelectorAll("p");
    allResults.forEach(p => p.textContent = p.textContent.split("=")[0] + "= ");
}
// Event listeners
