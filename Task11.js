console.log("Task 11");

function checkPatientType(name, age) {
    if (age < 18) {
        return name + " is a Minor.";
    } else {
        return name + " is an Adult.";
    }
}

console.log(checkPatientType("Garfield Garrison", 15));
console.log(checkPatientType("Selena Mathew", 21));