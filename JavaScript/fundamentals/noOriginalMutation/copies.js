// numbers has actual value, so copy copied whole value, so it wont mutate the original
const numbers = [10, 20, 30, 40, 50];
numbers;
const copyOfNumbers = [...numbers];
copyOfNumbers;
copyOfNumbers[0] = 100;
copyOfNumbers;
numbers;

// obj in array has a reference to the actual value.. bcos of this when a copy of
// obj arr is changed, the orignal also changes, as they are pointing to same references
const people = [{ name: "John" }, { name: "Jane" }];
people;
const copyOfPeople = [...people];
copyOfPeople;
copyOfPeople[0].name = "Jack";
copyOfPeople;
people;