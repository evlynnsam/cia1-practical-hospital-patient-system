console.log("Task 9");

let patients = [
    { id: 1, name: "Selena Mathew", age: 21, disease: "Fever", admitted: true },
    { id: 2, name: "Lee Cooper", age: 37, disease: "Dengue", admitted: true },
    { id: 3, name: "Jaden Joseph", age: 65, disease: "Arthritis", admitted: false },
    { id: 4, name: "Garfield Garrison", age: 15, disease: "Cough", admitted: false },
    { id: 5, name: "Noel Roy", age: 20, disease: "Constipation", admitted: true }
];

let removedPatient = patients.pop();
console.log("Removed Patient:", removedPatient.name);

patients.sort((a, b) => a.age - b.age);

console.log("Patients sorted by age:");
patients.forEach(p => console.log(`${p.name} - Age: ${p.age}`));