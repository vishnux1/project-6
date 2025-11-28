
let userName = prompt("What is your name?");
document.getElementById("message").textContent = "Welcome, " + userName + "!";


alert("Hello!" + userName);




function calculateGrade() {

    // Taking input for 5 subjects
    let sub1 = parseFloat(prompt("Enter marks for Subject 1:"));
    let sub2 = parseFloat(prompt("Enter marks for Subject 2:"));
    let sub3 = parseFloat(prompt("Enter marks for Subject 3:"));
    let sub4 = parseFloat(prompt("Enter marks for Subject 4:"));
    let sub5 = parseFloat(prompt("Enter marks for Subject 5:"));

    // Total marks
    let total = sub1 + sub2 + sub3 + sub4 + sub5;

    // Average marks
    let average = total / 5;

    let grade;

    // Grade calculation using if-else
    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Displaying results
    alert(
        "Total Marks: " + total +
        "\nAverage Marks: " + average.toFixed(2) +
        "\nGrade: " + grade
    );
}



let age = prompt("what is your age?");
age = number(age);  //for assign string value to number
alert("next year you will be" + (age + 1));