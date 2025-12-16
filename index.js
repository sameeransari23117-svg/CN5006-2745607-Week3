// Employee info
function EmployeeInfo(name, Salary) {
    console.log(`Welcome ${name}, Your monthly Salary is ${Salary}`);
}

const EmpSkills = (skills) => {
    console.log("Expert in " + skills);
}

console.log("This is my first program");

const EmpName = "John";
const EmpSalary = 50000;

EmployeeInfo(EmpName, EmpSalary);
EmpSkills("Java");

// Importing modules
const student = require('./StudentInfo');
const Person = require('./Person');

// Using student module
console.log("Student Name: " + student.getName());
console.log(student.Location());
console.log(student.dob);
console.log("Grade is " + student.Studentgrade(55));

// Creating new Person object
const person1 = new Person("Jim", "USA", "myemail@gmail.com");
console.log("Using Person Module:", person1.getPersonInfo());

console.log("Program ended");
os=require("os")
const util=require('util')
console.log("temporary directory"+ os.tmpdir() )
console.log("hostname: "+ os.hostname())
console.log("OS : " + os.platform() +"release:"+ os.release())
console.log("Uptime"+ (os.uptime())/3600 +" hours")
console.log("userInfo" + util.inspect(os.userInfo()))
console.log("Memory "+ os.totalmem()/1000000000 + "Giga byte")
console.log(" free: "+os.freemem()/1000000000 + "Giga byte")
console.log("CPU "+ util.inspect(os.cpus()))
console.log("Network"+ util.inspect(os.networkInterfaces()))
console.log("programe end");
