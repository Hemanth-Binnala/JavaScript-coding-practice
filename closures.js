// Create a function `createCounter` that returns a function.
// Each time the returned function is called, it should return a number
// that is incremented by 1 from the previous call.

function createCounter() {
    var a = 1;
    return function inner(){
       return a++;
    }
    
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// -----------------------------------------------------------------------------------------------------

// Create a function `once` that takes another function `fn` and returns a new function.
// The new function should call `fn` only once, no matter how many times it's called.
function once (fn){
    let called = false;
    let result
    return function (...args) {
    if (!called) {
      result = fn.apply(this, args);
      console.log(args)
      called = true;
      return result;
    }
    return undefined;
    }
    
}
const addOnce = once((a, b) => a + b);
console.log(addOnce(2, 3)); // 5
console.log(addOnce(5, 6)); // undefined (or some message)

// ------------------------------------------------------------------------------------------------------------

// Create a function `createSecretHolder(secret)` that returns an object with
// methods `getSecret()` and `setSecret(newSecret)`.
// The secret should be stored in a closure.


function createSecretHolder(a){
    return {
        getSecret : function(){
            return a
        },
        setSecret : function(b){
            return a = b
        }
    
    } 
}
const obj = createSecretHolder(42);
console.log(obj.getSecret()); // 42
obj.setSecret(100);
console.log(obj.getSecret()); // 100

//---------------------------------------------------------------------------------------

// Write a function that prints numbers 0 to 4 with a 1-second interval between each,
// using closures and `setTimeout`.
// Output:
// 0 (after 1s)
// 1 (after 2s)
// ...
function printNumbersWithDelay(){
    for(i=1;i<5;i++){
        (function(num){
            setTimeout(() => {
                console.log(num)
                
            },num*1000);
            })(i);
}
}

printNumbersWithDelay();

//////---------------------------------------------------------------------------------------------

// Write a function `makeMultiplier(factor)` that returns a function
// that multiplies any number by the `factor`.
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log(double(5)); // 10
console.log(triple(4)); // 12

function makeMultiplier(num){
    return function sai(b){
       return num * b;
    }
}

////////////////////////-------------------------------------------------------------------------------

// Create a function `runningAverage()` that returns a function.
// Each call to the returned function should accept a number and return
// the average of all numbers seen so far.
const avg = runningAverage();
console.log(avg(10)); // 10
console.log(avg(20)); // 15
console.log(avg(30)); // 20

function runningAverage(){
    let a = 0;
    let b = 0;
    return function avg (num){
        a = a + num
        b = b + 1
        return a/b
    }
}
//----------------------------------------------------------

// Write a function `add(a)(b)(c)` that returns the sum of a, b, and c using closures.
console.log(add(1)(2)(3)); // 6

function add(a){
    return function add1(b){
        c= a+b;
        return function add2(d){
            return c+d;
        }
    }
}

function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

/////////////////////////----------------------------------------------------

// Fix this function to log numbers 0 to 4 correctly using closures.
for (var i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log(i); // Outputs: 5 5 5 5 5
    }, i * 1000);
}


for (var i = 0; i < 5; i++) {
  (function (num) {
    setTimeout(function () {
      console.log(num);
    }, num * 1000);
  })(i);
}

for (var i=0;i<5;i++){
    (function(num){
        setTimeout(()=>{console.log(num)},i*1000)})(i)
}

/////////////////////-------------------------------------------------------------

const outerFunction = () => {
    let outerVariable = 'I am from outer function';

    let count = 0;
    const innerFunction = () => {
        console.log(count++)
        console.log(outerVariable); // Accesses outerVariable from outerFunction
        console.log('-------------------END----')
    }

    return innerFunction;
}

const innerFunc = outerFunction();
innerFunc(); // Output: I am from outer function
innerFunc();

innerFunc();
///////////////////////////////////////////////////////////////////////////////////////////////

function makeMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const multiplyByTwo = makeMultiplier(2);
console.log(multiplyByTwo(100)); // Output: 10

const multiplyByTen = makeMultiplier(10);
console.log(multiplyByTen(5)); // Output: 50
