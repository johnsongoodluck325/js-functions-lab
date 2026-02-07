function greet(name = "Goodluck") {
  return "Hello " + name;
}
console.log(greet("Goodluck Osayemwenre"));
console.log(greet()); 



function addNumbers(num1, num2) {
  return num1 + num2;
}

console.log("Sum:", addNumbers(5, 7)); 


let x = 13; 

function changeValue() {
  let x = 99; 
  console.log("Inside function, local x =", x);
}

console.log("Before function call, global x =", x);
changeValue();
console.log("After function call, global x =", x);

function outerFunction() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = outerFunction();
console.log("Counter:", counter()); 
console.log("Counter:", counter()); 
console.log("Counter:", counter()); 



function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log("Double 6 =", double(6)); 
console.log("Triple 6 =", triple(6));