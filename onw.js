let age = 20;

if (age >= 18) {
    console.log("You are eligible");
} else {
    console.log("You are not eligible");
}





let fullName = "muhammad hasan ashraf";

// Name uppercase
console.log(fullName.toUpperCase());

// Total characters
console.log(fullName.length);

// Check hasan available or not
console.log(fullName.includes("hasan"));





let number = 15;

// Positive or Negative
if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Even or Odd
if (number !== 0) {
    if (number % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}





for (let i = 1; i <= 10; i++) {

        if (i % 2 === 0) {
            console.log(i);
        }
    
    }






    let students = ["Ali", "Ahmed", "Sara", "Usman"];

// New student add
students.push("Hasan");

// First student remove
students.shift();

// Total length
console.log(students.length);

// Complete array
console.log(students);






function calculateGrade(marks) {

        if (marks >= 80) {
            console.log("A Grade");
    
        } else if (marks >= 70) {
            console.log("B Grade");
    
        } else if (marks >= 60) {
            console.log("C Grade");
    
        } else if (marks >= 50) {
            console.log("D Grade");
    
        } else {
            console.log("Fail");
        }
    
    }
    
    // Function calls
    calculateGrade(85);
    calculateGrade(75);
    calculateGrade(65);
    calculateGrade(55);
    calculateGrade(40);







    let numbers = [10, 25, 30, 45, 50, 65, 70];

let sum = 0;

// For loop
for (let i = 0; i < numbers.length; i++) {

    // Greater than 30
    if (numbers[i] > 30) {
        console.log(numbers[i]);
    }

    // Sum calculate
    sum = sum + numbers[i];

}

// Average calculate
let average = sum / numbers.length;

console.log("Total Sum:", sum);
console.log("Average:", average);





let text = "javascript";

let vowels = 0;

for (let i = 0; i < text.length; i++) {

    // Har character print
    console.log(text[i]);

    // Vowels check
    if (
        text[i] === "a" ||
        text[i] === "e" ||
        text[i] === "i" ||
        text[i] === "o" ||
        text[i] === "u"
    ) {
        vowels++;
    }

}

console.log("Total Vowels:", vowels);








let numbers = [12, 45, 7, 89, 34, 2, 56];

let largest = numbers[0];
let smallest = numbers[0];

for (let i = 1; i < numbers.length; i++) {

    // Largest number
    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    // Smallest number
    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }

}

console.log("Largest Number:", largest);
console.log("Smallest Number:", smallest);



let numbers = [12, 45, 7, 89, 34, 2, 56];

let largest = numbers[0];
let smallest = numbers[0];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }

}

console.log("Largest Number:", largest);
console.log("Smallest Number:", smallest);

