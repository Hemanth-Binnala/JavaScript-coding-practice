// function removeDuplicates(arr){
//     return [...new Set(arr)]
// }

// const strArr = ["Raj", "Raj", "Ram"];

// console.log(removeDuplicates(strArr));
// const numArr = [1,2,4,4,5,6,6,7]
// console.log(removeDuplicates(numArr));

function removeDuplicates(arr){
    const map = new Map()
    
    return arr.filter((item) => {
        if(!map.has(item)){
            map.set(item,true)
            return true;
        }
        return false;
    })
}
const strArr = ["Raj", "Raj", "Ram"];
console.log(removeDuplicates(strArr));
const numArr = [1,2,4,4,5,6,6,7]
console.log(removeDuplicates(numArr));

///////////////////////////////////////////////////////////////////////////////

a=[21,34,70,12,24,21,34,70]

function removeDuplicates(n){
    return [...new Set(n)];
}

////////////////////////////////////////////////////////////////////////////////

function removeDuplicates(n){
    return n.filter((item,index) => n.indexOf(item) === index)
}

/////////////////////////////////////////////////////////////////////////////////

function removeDuplicates(n){
    return n.reduce((acc,curr) => {
        if(!acc.includes(curr)){
            acc.push(curr)
        }
        return acc
    },[])
}

/////////////////////////////////////////////////////////////////////////////////////

function removeDuplicates(n){
    const seen = {}
    const uni = []
    
    for(let num of n){
        if(!seen[num]){
            seen[num] = true;
            uni.push(num)
        }
    }
    return {a: seen,b: uni}
    
}
console.log(removeDuplicates(a))
