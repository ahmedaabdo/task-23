// <----------------1----------------->
// function Shopping() {
//     let shoppingList = ["Milk", "Bread", "Eggs"];

//     shoppingList.push("Cheese");
//     shoppingList.unshift("Water");

//     console.log("After adding: " + shoppingList.join(", "));
//     console.log("Items count: " + shoppingList.length);

//     let removedFirst = shoppingList.shift();
//     let removedLast = shoppingList.pop();

//     console.log("Removed: " + removedFirst);
//     console.log("Removed: " + removedLast);

//     console.log("Final list: " + shoppingList.join(", "));
//     console.log("Items count: " + shoppingList.length);
// }

// Shopping();

// function findItem(arr, item) {
//     if (arr.some(drink => drink.toLowerCase() === item.toLowerCase())) {
//         console.log(item + " found");
//     } else {
//         console.log(item + " not found");
//     }
// }


// <--------------2--------------->
// let drinks = ["Water", "Juice", "Cola", "Tea"];

// findItem(drinks, "cola");
// findItem(drinks, "COLA");
// findItem(drinks, "cOlA");
// findItem(drinks, "coffee");

// function gradesReport(grades) {
//     if (!Array.isArray(grades) || grades.length === 0) {
//         console.log("Invalid grades array");
//         return;
//     }

//     for (let i = 0; i < grades.length; i++) {
//         if (typeof grades[i] !== "number" || Number.isNaN(grades[i])) {
//             console.log("Invalid grade value");
//             return;
//         }
//     }



// <--------------3-------------->
//     let sum = 0;
//     let highest = grades[0];
//     let lowest = grades[0];
//     let passedCount = 0;
//     let failedCount = 0;

//     for (let i = 0; i < grades.length; i++) {
//         let grade = grades[i];
//         sum += grade;

//         if (grade > highest) {
//             highest = grade;
//         }

//         if (grade < lowest) {
//             lowest = grade;
//         }

//         if (grade >= 50) {
//             passedCount++;
//         } else {
//             failedCount++;
//         }
//     }

//     let average = (sum / grades.length).toFixed(2);

//     console.log("Sum: " + sum);
//     console.log("Average: " + average);
//     console.log("Highest: " + highest);
//     console.log("Lowest: " + lowest);
//     console.log("Passed: " + passedCount);
//     console.log("Failed: " + failedCount);
// }
// let grades = [85, 42, 90, 67, 30, 78, 55];

// gradesReport(grades);
// gradesReport([]);
// gradesReport([85, "invalid", 90]);



// <------------4-------------->
// let numbers = [1, 2, 3, 4, 5, 6];
// function reverseArray(arr) {
//     let reverse = [];
//     for (let i = arr.length - 1; i >= 0; i--) {
//         // const element = array[i];
//         reverse.push(arr[i])

//     }
//     return reverse;

// }
// console.log("My reverse: " + reverseArray(numbers));
// console.log("Original after my function: " + numbers);
// console.log("Original after reverse(): " + numbers.reverse());



// <-------------5-------------->
// let numbers = [1, 2, 2, 3, 4, 4, 4, 5, 1];

// function removeDuplicates(arr) {
//     let addNew = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (!addNew.includes(arr[i])) {
//             addNew.push(arr[i]);
//         }
//     }

//     console.log("Unique: " + addNew);
//     console.log(`${"removed:"} ${arr.length - addNew.length}`);
// }

// removeDuplicates(numbers);



// <---------6------------->
// let playlist = ["Song A", "Song B", "Song C", "Song D", "Song E"];
// let newSongs = ["Song Y", "Song Z"];
// let topThree = playlist.slice(0, 3);
// let all = playlist.concat(newSongs);
// all.splice(1, 1, "Song x")


// console.log(topThree.join(" | "));
// console.log(all.join(" | "));
// console.log(all.length);



// <--------7--------->
// let students = ["Omar", "Ahmed", "Sara", "Mona", "Karim"];

// let sortSduents = students.slice();

// sortSduents.sort();

// console.log("A to Z: " + sortSduents.join(" , "));

// sortSduents.reverse();

// console.log("Z to A: " + sortSduents.join(" , "));

// console.log("Original: " + students.join(" , "));
// sortSduents.reverse();
// console.log("First: " + sortSduents[0] + " | Last: " + sortSduents[sortSduents.length - 1]);
// let countNumper = 0;
// for (let i = 0; i < students.length; i++) {
//     if (students[i].length > 4) {
//         countNumper++;
//     }

// }
// console.log("Names longer than 4 letters: " + countNumper);

// <--------------8-------------->
// function sentenceInfo(sentence) {
//     let words = sentence.split(" ");
//     console.log("Words: " + words.length);
//     console.log("First: " + words[0] + " | Last: " + words[words.length - 1]);

//     let longest = words[0];
//     for (let i = 1; i < words.length; i++) {
//         if (words[i].length > longest.length) {
//             longest = words[i];
//         }
//     }
//     console.log("Longest word: " + longest);
//     console.log("Reversed: " + words.slice().reverse().join(" "));
// }

// sentenceInfo("I love learning JavaScript");


// // <----------9------------>
// function isPalindrome(word) {
//     let Lowerword = word.toLowerCase();
//     let reversedWord = Lowerword.split("").reverse().join("");
//     return Lowerword === reversedWord;
// }
// console.log(isPalindrome("Racecar"));
// console.log(isPalindrome("level"));
// console.log(isPalindrome("hello"));
// console.log(isPalindrome("Eye"));

// <--------------10----------------->
// let classA = ["Ali", "Mona", "Omar", "Sara"];
// let classB = ["Sara", "Hassan", "Ali", "Nour"];

// function commonStudents(a, b) {
//     let commonValue = [];
//     for (let i = 0; i < a.length; i++) {
//         const currentValue = a[i];
//         if (b.includes(currentValue)) {
//             commonValue.push(currentValue);
//         }
//     }
//     return commonValue;
// }

// let resultcommon = commonStudents(classA, classB)
// console.log("Common (" + resultcommon.length + "): " + resultcommon);



// function OnlyIn(a, b) {
//     let Exsist = [];
//     for (let i = 0; i < a.length; i++) {
//         const currentValue = a[i];
//         if (!b.includes(currentValue)) {
//             Exsist.push(currentValue);
//         }
//     }
//     return Exsist;
// }
// let resultAnotB = OnlyIn(classA, classB)
// console.log("Common (" + resultAnotB.length + "): " + resultAnotB);



// function allStudents(a, b) {
//     let combined = a.concat(b);
//     let uniqueStudents = [];
//     for (let i = 0; i < combined.length; i++) {
//         const currentValue = combined[i];
//         if (!uniqueStudents.includes(currentValue)) {
//             uniqueStudents.push(currentValue);
//         }
//     }
//     return uniqueStudents;
// }

// let resultAll = allStudents(classA, classB);
// console.log("All students (" + resultAll.length + "): " + resultAll);



// <-----------To Do list Task------------>
let tasks = [];
let doneTasks = [];

function addTask(task) {
    const newTask = typeof task === "string" ? task.trim() : "";

    if (newTask.length === 0) {
        console.log("Task can't be empty");
        return;
    }

    if (tasks.includes(newTask)) {
        console.log("Task already exists");
        return;
    }

    tasks.push(newTask);
    console.log(`Added: ${newTask}`);
}

function removeTask(index) {
    if (typeof index !== "number" || !Number.isInteger(index) || index < 1 || index > tasks.length) {
        console.log("Invalid task number");
        return;
    }

    const removed = tasks.splice(index - 1, 1);
    console.log(`Removed: ${removed[0]}`);
}

function completeTask(index) {
    if (typeof index !== "number" || !Number.isInteger(index) || index < 1 || index > tasks.length) {
        console.log("Invalid task number");
        return;
    }

    const completedTask = tasks.splice(index - 1, 1)[0];
    doneTasks.push(completedTask);
    console.log(`Completed: ${completedTask}`);
}

function showTasks() {
    console.log(`--- To Do (${tasks.length}) ---`);
    if (tasks.length === 0) {
        console.log("No tasks");
    } else {
        tasks.forEach((task, idx) => {
            console.log(`${idx + 1}. ${task}`);
        });
    }

    console.log(`--- Done (${doneTasks.length}) ---`);
    if (doneTasks.length === 0) {
        console.log("No tasks");
    } else {
        doneTasks.forEach((task, idx) => {
            console.log(`${idx + 1}. ${task}`);
        });
    }
}

function clearDone() {
    const count = doneTasks.length;
    doneTasks.length = 0;
    console.log(`Cleared ${count} done tasks`);
}

addTask("Study JS");
addTask("Go to gym");
addTask("Buy milk");
showTasks();
completeTask(3);
showTasks();
removeTask(2);
clearDone();
showTasks();