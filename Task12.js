console.log("Task 12");

const checkPatientTypeArrow = (name, age) => {
    return age < 18 ? `${name} is a Minor.` : `${name} is an Adult.`;
};

console.log(checkPatientTypeArrow("Jaden Joseph", 65));
console.log(checkPatientTypeArrow("Daine George", 5));