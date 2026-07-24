console.log("Task 13");

let patient = {
    id: 101,
    name: "Selena Mathew",
    age: 22,
    disease: "Fever",
    admitted: true
};

console.log(`
Patient Summary:
-----------------
Name    : ${patient.name}
Age     : ${patient.age}
Disease : ${patient.disease}
Admitted: ${patient.admitted ? "Yes" : "No"}
`);