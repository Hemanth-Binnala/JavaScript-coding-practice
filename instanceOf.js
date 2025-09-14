console.log([] instanceof Array); // true
console.log([] instanceof Object); // true
console.log({} instanceof Object); // true
console.log(function(){} instanceof Object); // true
console.log(new Int8Array() instanceof Object); // true
console.log(new Map() instanceof Object); // true
console.log(function f() {} instanceof Object); // true
console.log(null instanceof Object); // false
console.log(({}) instanceof Function); // false
console.log(new Date() instanceof Date); // true
console.log(new RegExp('') instanceof RegExp); // true
console.log(function* g() {} instanceof Function); // true

console.log([] instanceof Array);               // true
console.log([] instanceof Object);              // true (arrays are objects)
console.log({} instanceof Object);              // true
console.log(function(){} instanceof Function);  // true
// console.log(() => {}instanceof Function);      // true
console.log(new Date() instanceof Date);        // true
console.log(new Date() instanceof Object);      // true (Date inherits from Object)
console.log(/abc/ instanceof RegExp);           // true
console.log(new RegExp('abc') instanceof RegExp); // true
console.log(new Map() instanceof Map);          // true
console.log(new Map() instanceof Object);       // true
console.log(new Set() instanceof Set);          // true
console.log(new WeakMap() instanceof WeakMap);  // true
console.log(new WeakSet() instanceof WeakSet);  // true
console.log(new Error() instanceof Error);      // true
console.log(Promise.resolve() instanceof Promise); // true
console.log(Object.create(null) instanceof Object); // false (no prototype chain)
console.log([] instanceof Function);            // false
console.log({} instanceof Array);                // false
console.log(null instanceof Object);             // false
console.log(undefined instanceof Object);        // false
console.log(123 instanceof Number);               // false (primitive number)
console.log(new Number(123) instanceof Number);  // true (wrapper object)
console.log("abc" instanceof String);             // false (primitive string)
console.log(new String("abc") instanceof String); // true (wrapper object)
console.log(true instanceof Boolean);              // false (primitive boolean)
console.log(new Boolean(true) instanceof Boolean); // true (wrapper object)
console.log(class {} instanceof Function);        // false (class is a function, but this is an expression, not instance)
console.log(new (class {})() instanceof Object);  // true
console.log(new (class {})() instanceof Function);// false
console.log((function(){}) instanceof Object);    // false
console.log((function(){}) instanceof Function);  // true
console.log([] instanceof Object);                 // true
console.log({} instanceof Function);               // false
console.log(function(){} instanceof Object);       // true (functions are objects)
console.log(Symbol() instanceof Object);           // false (symbols are primitives)
console.log(Object instanceof Function);           // true (Object is a function constructor)
console.log(Array instanceof Function);            // true
console.log(Function instanceof Object);           // true
console.log(new Boolean(false) instanceof Object); // true
console.log(new Number(0) instanceof Object);      // true
console.log(new String('') instanceof Object);     // true
console.log(new Error() instanceof Object);        // true
console.log(new Date() instanceof Function);       // false
console.log(Promise instanceof Function);          // true
console.log(Promise instanceof Object);            // true
console.log(Math instanceof Object);                // false (Math is a plain object, not a constructor function)
console.log(JSON instanceof Object);                // false (same as above)
console.log(arguments instanceof Object);           // true (arguments object is object)
console.log(arguments instanceof Array);            // false
