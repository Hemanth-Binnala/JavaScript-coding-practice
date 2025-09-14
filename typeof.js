console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object"
console.log(typeof 123); // "number"
console.log(typeof function(){}); // "function"
console.log(typeof []); // "object"
console.log(typeof {}); // "object"
console.log(typeof Symbol('x')); // "symbol"
console.log(typeof BigInt(10)); // "bigint"
console.log(typeof new Boolean(false)); // "object"
console.log(typeof new Number(0)); // "object"
console.log(typeof Symbol('x')); // "symbol"
console.log(typeof BigInt(123)); // "bigint"
console.log(typeof (() => {}).prototype); // "undefined"
console.log(typeof (() => {}).constructor); // "function"
console.log(typeof class {}); // "function"
console.log(typeof (async () => {})); // "function"

console.log(typeof undefined);           // "undefined"
console.log(typeof null);                // "object"     // historical bug
console.log(typeof 123);                 // "number"
console.log(typeof NaN);                 // "number"     // NaN is still a number
console.log(typeof 'hello');             // "string"
console.log(typeof true);                // "boolean"
console.log(typeof false);               // "boolean"
console.log(typeof []);                  // "object"     // arrays are objects
console.log(typeof {});                  // "object"
console.log(typeof function(){});        // "function"
console.log(typeof (() => {}));          // "function"
console.log(typeof Symbol());            // "symbol"
console.log(typeof BigInt(10));          // "bigint"
console.log(typeof new Number(123));     // "object"     // wrapper object
console.log(typeof new String("abc"));   // "object"
console.log(typeof new Boolean(false));  // "object"
console.log(typeof Math);                // "object"
console.log(typeof JSON);                // "object"
console.log(typeof new Date());          // "object"
console.log(typeof Infinity);            // "number"
console.log(typeof -Infinity);           // "number"
console.log(typeof 0n);                  // "bigint"
console.log(typeof document);            // "object"     // browser only
console.log(typeof window);              // "object"     // browser only
console.log(typeof globalThis);          // "object"     // cross-platform global
console.log(typeof class {});            // "function"   // classes are functions
console.log(typeof async function() {}); // "function"
console.log(typeof (function* () {}));   // "function"
console.log(typeof /abc/);               // "object"     // RegExp is object
console.log(typeof new RegExp('abc'));   // "object"
console.log(typeof new Map());           // "object"
console.log(typeof new Set());           // "object"
console.log(typeof new WeakMap());       // "object"
console.log(typeof new WeakSet());       // "object"
console.log(typeof new Error("oops"));   // "object"
console.log(typeof Promise.resolve());   // "object"
console.log(typeof arguments);           // "object"     // only in functions
console.log(typeof Array);               // "function"
console.log(typeof Object);              // "function"
console.log(typeof Number);              // "function"
console.log(typeof String);              // "function"
console.log(typeof Boolean);             // "function"
console.log(typeof undefinedVariable);   // "undefined"  // doesn't throw
console.log(typeof typeof 123);          // "string"     // typeof returns a string
console.log(typeof (() => {}).prototype);// "undefined"  // arrow functions have no prototype
console.log(typeof (() => {}).constructor); // "function"
console.log(typeof Object.create(null)); // "object"
console.log(typeof parseInt);            // "function"
console.log(typeof setTimeout);          // "function"
console.log(typeof Symbol.iterator);     // "symbol"

