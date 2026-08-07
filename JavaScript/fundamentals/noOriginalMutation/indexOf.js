const names = ["Alice", "Bob", "Tiff", "Bruce", "Alice"];

console.log(names.indexOf("Alice"));
console.log(names.indexOf("Alice", 1));
console.log(names.indexOf("Sally"));

console.log(names.lastIndexOf("Alice"));

// less efficient
console.log(names.findIndex((name) => name === "Bruce"));

const names = ["Alice", "Bob", "Tiff", "Bruce", "Alice"];

// much better choice to find
console.log(names.find((value) => value === "Alice"));

const people = [{ name: "John" }, { name: "Jane" }];
const person = people.find((p) => p.name === "Jane");
person;
person.name = "Sally";
person;
people;