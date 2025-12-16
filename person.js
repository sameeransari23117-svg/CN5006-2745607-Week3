// Person.js
class Person {
    constructor(name, country, email) {
        this.name = name;
        this.country = country;
        this.email = email;
    }

    getPersonInfo() {
        return `Name: ${this.name}, Country: ${this.country}, Email: ${this.email}`;
    }
}

module.exports = Person; // Export the class directly
