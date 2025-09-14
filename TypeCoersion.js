// String,Number,Boolean

console.log(1 + '1'); // 11
console.log('2' * '3'); // 6
console.log('4' - 2); // 2
console.log(true + 1); // 2
console.log(false + '1'); //false1
console.log(typeof(false + '1')); //string
console.log(1 + true + '3') //23
console.log(typeof(1 + true + '3')) //string
console.log(true + '1');  // true1
console.log(true + "1" + 1) // true11
console.log(1 + true + "1") // 21

console.log('3' + false); // 3false
console.log('5' - true); // 4
console.log('6' * false); // 0
console.log('7' / null); // infinity
console.log('8' * undefined); //NaN
console.log('7' / undefined); // NaN
console.log('5' - undefined); // NaN
console.log('6' * undefined); // NaN
console.log('3' + undefined); // 3undefined
console.log(3 + undefined); // NaN

console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == ''); // true
console.log(false == '0'); // true
console.log(null == undefined); // true
console.log('0' == 0); // true
console.log([] == 0); // true
console.log([1] + [2,3]); // 12,3
console.log([1,4] + [2,3]); // 1,42,3
console.log([1,4,5] + [2,3]); // 1,4,52,3
console.log(['a','b'] + ['c' , 'd'])
console.log([] + {}); // '[object object]'

//Arrays,objects,null,undefined

console.log({} + []); // NaN
console.log([] + []); // ''
console.log([1,2] == '1,2'); // true
console.log([] == false); // true
console.log(![]); // false

console.log(+[]); // 0
console.log(!!'false'); // true
console.log('' == false); // true
console.log(null == 0); // false
console.log(undefined == false); // false

console.log([] == ''); // true
console.log([null] == ''); // true
console.log([undefined] == ''); // true
console.log([1,2,3] + 4); // 1,2,23
console.log([].toString());  // ''
console.log({}.toString()); // [object object]
console.log({valueOf() { return 3 }} + 1); // 4
console.log({toString() { return '4' }} + 1); // 41
console.log(new Date() + 1); // Tue Jun 03 2025 07:49:14 GMT+0000 (Coordinated Universal Time)1
console.log(new Boolean(false) == false); // true


console.log('5' + 3 + 2); // 532
console.log(5 + 3 + '2'); // 82
console.log('' + 1 - 1); // 0
console.log([] + 1); // 1
console.log([1] + 1); // 11
console.log([1,2] + [3,4]); // 1,23,4
console.log({} + []); // [object object]
console.log(true + true); // 1
console.log(false + false); // 0
console.log(true == 1); // true

console.log(({}) + []); // '[object object]'
console.log({} + []); // 0
console.log([] + []); // ''
console.log([] + {}); // '[object object]'
console.log(({}) + ({})); // [object Object][object Object]
console.log({} + {}); // NaN