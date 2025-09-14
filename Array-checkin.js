// const checkAnagram = (input1, input2) => {
    
//     // input.split('').
//     return input1.split('').sort().join('') === input2.split('').sort().join('');
// }

// console.log(checkAnagram('abcdb', 'dcbaw'))

const string1 = 'Race'
const string2 = 'Care'

console.log(string1.toLowerCase())
console.log(string2.toLowerCase())
console.log(string2.split())
console.log(string2.split(""))
console.log(string2.split("").sort())
console.log(string2.split("").sort().join())
console.log(string2.split("").sort().join(''))
console.log(string1.toLowerCase().split('').sort().join(''))
console.log(string2.toLowerCase().split('').sort().join(''))
console.log(string1.toLowerCase().split('').sort().join('') === string2.toLowerCase().split('').sort().join(''))

const anagramCheck = (s1,s2) => {
    return s1.toLowerCase().split('').sort().join('') === s2.toLowerCase().split('').sort().join('')
}

console.log(anagramCheck(string1,string2))