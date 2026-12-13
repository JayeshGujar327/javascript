
// parameter and return type//
function greet(name) {
    return "hello: " + name;
}

let msg = greet("jay");

console.log(msg);

// return type with multiple parameters  // 
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);

function student(name, age, course) {
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Course:", course);
}

student("Jayesh", 24, "JavaScript");

//

function student(name, ...subjects) {

    console.log("Name:", name);
    console.log("Subjects:", subjects);
}

student(
    "Jayesh",
    "JavaScript",
    "React",
    "Node.js"
);