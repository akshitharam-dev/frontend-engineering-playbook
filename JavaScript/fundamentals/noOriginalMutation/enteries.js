const values = [10, 20, 30, 40, 50];

// value.enteries give arr of  [index, value]
// value.values give arr of  [values]
values.entries();
for (const value of values.values()) {
  console.log(value);
}

const customers = {
  Jack: 12,
  Jim: 15,
  Sally: 18,
};

function sum(objOrArray) {
  return Object.values(objOrArray).reduce((sum, value) => sum + value, 0);
}

sum(values);
sum(customers);