for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log(" Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
for (let i = 100; i <= 999; i++) {
  let a = i % 10
  let b = Math.floor(i / 10) % 10
  let c = Math.floor(i / 100)
  if (a * a * a + b * b * b + c * c * c === i) {
    console.log(i);
  }
}

for (let i = 1; i <= 9; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row = row + (j + "x" + i + "=" + j * i + " ");
  }
  console.log(row);
}