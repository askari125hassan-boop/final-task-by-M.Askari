//task 1 start
function findLargest() {
let numbers = [12, 45, 7, 89, 23, 56, 91, 34];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
if (numbers[i] > largest) {
largest = numbers[i];
 }
 }

 document.getElementById("largestAns").innerHTML = "Largest Number is: " + largest;
}
//task 1 end


//task 2 start
function countEvenOdd() {
let numbers = [10, 15, 8, 23, 42, 7, 90, 11];
let evenArr = [];
let oddArr = [];

for (let i = 0; i < numbers.length; i++) {
if (numbers[i] % 2 == 0) {
 evenArr.push(numbers[i]);
} else {
oddArr.push(numbers[i]);
}
}

document.getElementById("countAns").innerHTML = "Even: " + evenArr.length + " | Odd: " + oddArr.length;
}
//task 2 end


//task 3 start
function checkVowel() {
    let letter = document.getElementById("letterInput").value;
    let ans = document.getElementById("vowelAns");

    if (letter == "a"  ||  letter == "e" || letter == "i" || letter == "o" || letter == "u" ||
        letter == "A" || letter == "E" || letter == "I" || letter == "O" || letter == "U") {
        ans.innerHTML = "Vowel";
    } else {
        ans.innerHTML = "Consonant";
    }
}
//task 3 end


//task 4 start
function checkPassword() {
    let pass = document.getElementById("passInput").value;
    let ans = document.getElementById("passAns");

    if (pass == "12345") {
        ans.innerHTML = "Login Successful";
    } else {
        ans.innerHTML = "Invalid Password";
    }
}
//task 4 end


//task 5 start
function generateTable() {
    let num = document.getElementById("tableNum").value;
    let ans = document.getElementById("tableAns");
    ans.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        ans.innerHTML += num + " x " + i + " = " + (num * i) + "<br>";
    }
}
//task 5 end


//task 6 start
function countStudents() {
    let students = ["askari", "fatima", "shaheer", "akbar", "ayaan"];
    let ans = document.getElementById("studentCountAns");

    ans.innerHTML = "Total Students: " + students.length;
}
//task 6 end