enum Role {
    Admin = "Admin",
    User = "User",
    Guest = "Guest"
}

class Person {
    name: string;
    phone?: number;
    role: Role;

    constructor(name: string, phone?: number,) {
        this.name = name;
        this.phone = phone;
        this.role = Role.User;
    }
}

function sayHello(person: Person): void {
        if (person.phone) {
            console.log(`Hello, my name is ${person.name} and my phone number is ${person.phone}.Role: ${person.role}`);
        } else {
            console.log(`Hello, my name is ${person.name} and I don't have a phone number. Role: ${person.role}`);
        }
    }

const person1 = new Person("Alice",30);
sayHello(person1); // Output: Hello, my name is Alice and my phone number is 30. Role: User
