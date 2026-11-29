"use strict";
var Role;
(function (Role) {
    Role["Admin"] = "Admin";
    Role["User"] = "User";
    Role["Guest"] = "Guest";
})(Role || (Role = {}));
class Person {
    name;
    phone;
    role;
    constructor(name, phone) {
        this.name = name;
        this.phone = phone;
        this.role = Role.User;
    }
}
function sayHello(person) {
    if (person.phone) {
        console.log(`Hello, my name is ${person.name} and my phone number is ${person.phone}.Role: ${person.role}`);
    }
    else {
        console.log(`Hello, my name is ${person.name} and I don't have a phone number. Role: ${person.role}`);
    }
}
const person1 = new Person("Alice");
sayHello(person1); // Output: Hello, my name is Alice and my phone number is 30. Role: User
