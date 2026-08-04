// for loop:

// 1. useful to create data
const arrayOfNumbers = [];
for (let value = 10; value <= 50; value += 10) {
  arrayOfNumbers.push(value);
}

// 2. Do not iterate through the array
for (let index = 0; index < arrayOfNumbers.length; index++) {
  console.log(arrayOfNumbers[index]);
}

const numbers = [10, 20, 30, 40, 50];

// 3. for-in: used to get the index of array
for (const index in numbers) {
  console.log(index);
  console.log(numbers[index]);
}

// 4. for-of: used to get the value of array
for (const value of numbers) {
  if (value > 20) {
    break;
  }
  console.log(value);
}


// forEach loop:

// 1. usefull to overcome possible issues on for. But can not break out of it
numbers.forEach((value, index) => {
  console.log(value);
  console.log(index);
});

// 2. Its not great with async functions. It works in parallel different from for loop
function getById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Got ${id}`);
      resolve(id);
    }, 1000);
  });
}

(async function () {
  const ids = [10, 20, 30];
  // for (const id of ids) {
  //   await getById(id);
  // }
  ids.forEach(async (id) => {
    await getById(id);
  });
})();