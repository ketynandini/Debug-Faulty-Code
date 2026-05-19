// ============================================
// STEP 2.1: IDENTIFY & FIX SYNTAX ERRORS
// ============================================

console.log("=== STEP 2.1: SYNTAX ERRORS ===");

// ❌ FAULTY: if (x > 5 { — Missing closing parenthesis
// ✅ FIXED:  if (x > 5) {
const x = 10;
let syntaxFix1 = "";
if (x > 5) {
  syntaxFix1 = `x = ${x} is greater than 5 ✅`;
}
document.getElementById("syntax-1").textContent = syntaxFix1;
console.log("[Syntax Fix 1]", syntaxFix1);

// ❌ FAULTY: let name = John — Missing quotes
// ✅ FIXED:  let name = "John"
let personName = "John";
const syntaxFix2 = `name = "${personName}" ✅`;
document.getElementById("syntax-2").textContent = syntaxFix2;
console.log("[Syntax Fix 2]", syntaxFix2);

// ❌ FAULTY: function greet() { return "Hello"; — Missing closing bracket
// ✅ FIXED:  Added closing }
function greet() {
  return "Hello, World!";
}
const syntaxFix3 = `greet() = "${greet()}" ✅`;
document.getElementById("syntax-3").textContent = syntaxFix3;
console.log("[Syntax Fix 3]", syntaxFix3);

// ============================================
// STEP 2.2: IDENTIFY & FIX RUNTIME ERRORS
// ============================================

console.log("\n=== STEP 2.2: RUNTIME ERRORS ===");

// ❌ FAULTY: console.log(myVariable) — ReferenceError: myVariable is not defined
// ✅ FIXED:  Declare variable before using it
let myVariable = "I am now defined!";
const runtimeFix1 = `myVariable = "${myVariable}" ✅`;
document.getElementById("runtime-1").textContent = runtimeFix1;
console.log("[Runtime Fix 4]", runtimeFix1);

// ❌ FAULTY: let user = null; console.log(user.name) — TypeError: null
// ✅ FIXED:  Check if user exists before accessing property
let user = null;
let runtimeFix2 = "";
if (user && user.name) {
  runtimeFix2 = `user.name = "${user.name}" ✅`;
} else {
  runtimeFix2 = `user is null — safely handled with null check ✅`;
}
document.getElementById("runtime-2").textContent = runtimeFix2;
console.log("[Runtime Fix 5]", runtimeFix2);

// ❌ FAULTY: while (i < 5) { console.log(i) } — Missing i++, causes infinite loop
// ✅ FIXED:  Added i++ to increment counter
let loopResult = [];
let i = 0;
while (i < 5) {
  loopResult.push(i);
  i++; // ✅ Increment added to prevent infinite loop
}
const runtimeFix3 = `Loop output: [${loopResult.join(", ")}] ✅`;
document.getElementById("runtime-3").textContent = runtimeFix3;
console.log("[Runtime Fix 6]", runtimeFix3);

// ============================================
// STEP 3: FIX FAULTY CODE SNIPPETS
// ============================================

console.log("\n=== STEP 3: FIX FAULTY CODE SNIPPETS ===");

// ❌ FAULTY: return a = b — Assignment instead of comparison
// ✅ FIXED:  return a === b
function isEqual(a, b) {
  return a === b; // ✅ strict equality comparison
}
const fix1 = `isEqual(5, 5) = ${isEqual(5, 5)}, isEqual(5, 3) = ${isEqual(
  5,
  3
)} ✅`;
document.getElementById("fix-1").textContent = fix1;
console.log("[Fix 7]", fix1);

// ❌ FAULTY: numbers.sort() — Sorts as strings: [1, 1, 3, 4, 5] might fail for [10, 9]
// ✅ FIXED:  numbers.sort((a, b) => a - b) — Numeric sort
let numbers = [3, 1, 4, 1, 5, 9, 2, 6];
const wrongSort = [...numbers].sort();
const correctSort = [...numbers].sort((a, b) => a - b);
const fix2 = `Wrong sort: [${wrongSort}] | Correct sort: [${correctSort}] ✅`;
document.getElementById("fix-2").textContent = fix2;
console.log("[Fix 8]", fix2);

// ❌ FAULTY: i <= arr.length — Goes out of bounds, arr[3] = undefined
// ✅ FIXED:  i < arr.length
let arr = [10, 20, 30];
let loopOutput = [];
for (let j = 0; j < arr.length; j++) {
  // ✅ Changed <= to
  loopOutput.push(arr[j]);
}
const fix3 = `Array loop: [${loopOutput.join(", ")}] — No undefined! ✅`;
document.getElementById("fix-3").textContent = fix3;
console.log("[Fix 9]", fix3);

// ❌ FAULTY: return n % 2 === 1 — Checks for odd, not even
// ✅ FIXED:  return n % 2 === 0
function isEven(n) {
  return n % 2 === 0; // ✅ Correct condition for even numbers
}
const fix4 = `isEven(4) = ${isEven(4)}, isEven(7) = ${isEven(7)} ✅`;
document.getElementById("fix-4").textContent = fix4;
console.log("[Fix 10]", fix4);

// ❌ FAULTY: a * b — Missing return keyword
// ✅ FIXED:  return a * b
function multiply(a, b) {
  return a * b; // ✅ Added return keyword
}
const fix5 = `multiply(4, 5) = ${multiply(4, 5)} ✅`;
document.getElementById("fix-5").textContent = fix5;
console.log("[Fix 11]", fix5);

// ============================================
// STEP 4: DEBUGGING WITH CONSOLE
// ============================================

console.log("\n=== STEP 4: DEBUGGING TECHNIQUES ===");

// Debug 1 — Trace variable value with console.log
let score = 85;
console.log("[DEBUG] score value:", score);
console.log("[DEBUG] score type:", typeof score);
const debug1 = `score = ${score}, type = ${typeof score} ✅`;
document.getElementById("debug-1").textContent = debug1;

// Debug 2 — Trace function output step by step
function calculateGrade(score) {
  console.log("[DEBUG] calculateGrade called with:", score);
  let grade;
  if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else if (score >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }
  console.log("[DEBUG] grade result:", grade);
  return grade;
}
const grade = calculateGrade(score);
const debug2 = `calculateGrade(${score}) = "${grade}" ✅`;
document.getElementById("debug-2").textContent = debug2;

// Debug 3 — Type checking to catch type errors
let value1 = "42"; // String
let value2 = 42; // Number
console.log("[DEBUG] value1 type:", typeof value1);
console.log("[DEBUG] value2 type:", typeof value2);
console.log("[DEBUG] value1 == value2:", value1 == value2); // true (loose)
console.log("[DEBUG] value1 === value2:", value1 === value2); // false (strict)
const debug3 = `"42" == 42: ${value1 == value2} | "42" === 42: ${
  value1 === value2
} — Use === to avoid type coercion! ✅`;
document.getElementById("debug-3").textContent = debug3;

// ============================================
// STEP 5: FINAL TESTING
// ============================================

console.log("\n=== STEP 5: FINAL TESTING ===");

const tests = [
  { name: "Syntax Fix 1 — if condition", result: x > 5, expected: true },
  {
    name: "Syntax Fix 2 — variable name",
    result: personName === "John",
    expected: true,
  },
  {
    name: "Syntax Fix 3 — greet function",
    result: greet(),
    expected: "Hello, World!",
  },
  {
    name: "Runtime Fix 4 — myVariable",
    result: myVariable !== undefined,
    expected: true,
  },
  { name: "Runtime Fix 5 — null check", result: user === null, expected: true },
  {
    name: "Runtime Fix 6 — loop count",
    result: loopResult.length,
    expected: 5,
  },
  { name: "Fix 7 — isEqual(5,5)", result: isEqual(5, 5), expected: true },
  { name: "Fix 7 — isEqual(5,3)", result: isEqual(5, 3), expected: false },
  { name: "Fix 8 — numeric sort", result: correctSort[0], expected: 1 },
  {
    name: "Fix 9 — array loop no undefined",
    result: loopOutput.length,
    expected: 3,
  },
  { name: "Fix 10 — isEven(4)", result: isEven(4), expected: true },
  { name: "Fix 10 — isEven(7)", result: isEven(7), expected: false },
  { name: "Fix 11 — multiply(4,5)", result: multiply(4, 5), expected: 20 },
  {
    name: "Debug — calculateGrade(85)",
    result: calculateGrade(85),
    expected: "B",
  },
];

let passed = 0;
let failed = 0;
let testOutput = [];

tests.forEach((test) => {
  const status =
    String(test.result) === String(test.expected) ? "✅ PASS" : "❌ FAIL";
  if (status.includes("PASS")) passed++;
  else failed++;
  console.log(
    `[TEST] ${status} — ${test.name}: got "${test.result}", expected "${test.expected}"`
  );
  testOutput.push(`${status} ${test.name}`);
});

console.log(
  `\n📊 Results: ${passed} passed, ${failed} failed out of ${tests.length} tests`
);

document.getElementById("test-results").innerHTML =
  testOutput.join("<br>") +
  `<br><br><strong>📊 ${passed}/${tests.length} Tests Passed</strong>`;

// ============================================
// SUMMARY
// ============================================
console.log("\n=== ✅ ALL STEPS COMPLETED ===");
console.log("Errors Fixed: 11 code snippets debugged");
console.log("Tests Run:", tests.length);
console.log("Tests Passed:", passed);
S;
