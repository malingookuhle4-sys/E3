// TODO: Create a global variable called globalCount
let globalCount = 0;
// TODO: Create a function that demonstrates local scope
function showLocalScope() {
    let localCount = 10;
    console.log("Inside function - globalCount: " + globalCount);
    console.log("Inside function - globalCount: " + globalCount);
}
// TODO: Create a function that tries to modify both variables
function modifyCounts() {
    globalCount = 5;
    let localCount = 20;
    console.log("Inside modifyCounts - localCount: " + localCount);
    console.log("Inside modifyCounts - globalCount: " + globalCount);
}
// TODO: Create a Student constructor function
function Student(name, age, course)
{
    this.name = name;
    this.age = age;
    this.course = course;
}
// TODO: Create several student instances
let student1 = new Student("Okuhle", 19, "Web Development");
let student2 = new Student("Ashiq", 19, "Data Science" );
let student3 = new Student("Ismaeel", 23, "Design");
// TODO: Create an object literal with nested properties
let school = {
    name: "Code Academy",
    location: "Cape Town",
    principal: {
        name: "Mrs Jackson",
        age: 45
    },
    courses: {
        webDev: "JavaScript",
        data: "Python"
    }
};

console.log(school);
console.log(school.principal.name);
console.log(school.courses.webDev);