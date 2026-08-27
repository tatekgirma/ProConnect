// Part 1 Exercises (use Copilot inline suggestions)

// Exercise 1: Comment-Driven Development
// Function to calculate the factorial of a number

function factorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}
console.log(factorial(5)); // Output: 120

// Exercise 2: Array Operations
const numList = [1, 2, 3, 4, 5];
//filter even numbers from the array
const evenNumbers = numList.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]

// Exercise 3: Function from Signature
// Type this on a new line and press Enter:
// function reverseString(str)

function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello")); // Output: "olleh"

//function to capitalize the first letter of each word in a string
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(capitalizeWords("hello world")); // Output: "Hello World"

// Exercise 4: Process User Data
// Create a function that accepts user data as input, validates that the data meets the required criteria, and returns the validated data."
function validateUserData(userData) {
  // Example validation criteria (replace with actual requirements)
  if (!userData.name || userData.name.length < 2) {
    throw new Error("Invalid name");
  }
  if (!userData.email || !userData.email.includes("@")) {
    throw new Error("Invalid email");
  }
  return userData;
}

//tips for inline suggestions: Use Copilot to generate code snippets, comments, and documentation. You can also use it to refactor code and suggest improvements.

//validate email format using regex, return true if valid function validateEmail(email) {
//...........Tip one

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return emailRegex.test(email);

console.log(validateEmail("test@example.com")); // Output: true

//...........Tip one
function calculateMonthlyMorgage(principal, annualInterestRate, years) {
  const monthlyInterestRate = annualInterestRate / 12 / 100;
  const numberOfPayments = years * 12;
  const monthlyPayment =
    (principal * monthlyInterestRate) /
    (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments));
  return monthlyPayment.toFixed(2);
}

// function processUserData(users) {
//   let result = [];
//   for (let i = 0; i < users.length; i++) {
//     if (users[i].age >= 18) {
//       result.push({ name: users[i].name, email: users[i].email });
//     }
//   }
//   return result;
// }

// function processUserData(users) {
//   return users
//     .filter(({ age }) => age >= 18)
//     .map(({ name, email }) => ({ name, email }));
// }

function processUserData(users) {
  if (!Array.isArray(users)) {
    throw new TypeError("Input must be an array of user objects");
  }

  try {
    return users
      .filter(user => {
        if (!user || typeof user !== "object") {
          throw new TypeError("Each user must be an object");
        }
        if (typeof user.age !== "number" || !Number.isFinite(user.age)) {
          throw new TypeError("Each user must have a valid age");
        }
        if (typeof user.name !== "string" || !user.name.trim()) {
          throw new TypeError("Each user must have a valid name");
        }
        if (typeof user.email !== "string" || !user.email.includes("@")) {
          throw new TypeError("Each user must have a valid email");
        }
        return user.age >= 18;
      })
      .map(({ name, email }) => ({ name, email }));
  } catch (error) {
    console.error("Unable to process user data:", error.message);
    return [];
  }
}
