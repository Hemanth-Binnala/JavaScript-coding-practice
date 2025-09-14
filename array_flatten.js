// const array = [1,2, [3,4, [5,6], [7,8], 9], [10, 11]];

// const output = (arr, temp=[]) => {
    
//     arr.map((data, i) => {
//         if(Array.isArray(data)){
//             return output(arr[i], temp)
//         } else {
//             temp.push(arr[i])
//         }
//     })
//     return temp
// }

// console.log(output(array))

const array = [1,2, [3,4, [5,6], [7,8], 9], [10, 11]];
const number = [ 1, 2, 3]

console.log(number.length)
console.log(array.length)
console.log(array.toString().split('['))
console.log([].concat(...array))
console.log([].concat.apply([],array))
console.log(Array.isArray(array))
console.log(array.toString())
console.log(array.toString().split())
console.log(array.toString().split(''))
console.log(array.toString().split('').map(Number))
console.log(array.toString().split(',').map(Number)) // with methods
console.log(array.flat())
console.log(array.flat(2))
const flatArray = (inputArray,temp = []) => {
    inputArray.map((data,i) => {
        console.log('data',data)
        console.log('i',i)
        console.log('-------------------')
        if(Array.isArray(data)){
            return flatArray(inputArray[i],temp)
        }
        else {
            temp.push(inputArray[i]);
        }
    })
    return temp;
    }
console.log(flatArray(array));

console.log([].concat(...array))

//////////////////////////////////////////////////////////////////////////////////////////

//ANOTHER METHOD

// (e.g., [1, [2, [3, 4]], 5] → [1, 2, 3, 4, 5])

arr = [1, [2, [3, 4]], 5]
function flattenArray(arr,a=[]){
    for(let i in arr){
        if(Array.isArray(arr[i])){
            flattenArray(arr[i],a);
        }
        else{
           a.push(arr[i]) 
        } 
    }
    return a;
}
console.log(flattenArray(arr));

console.log(a.flat(Infinity))