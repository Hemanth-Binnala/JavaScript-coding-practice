arr = [2,3,4,5,5,3,2,1,7,9]

function nonDuplicateArray(arr){
    const map = new Map();
    
    for(let n of arr){
        map.set(n,(map.get(n) || 0) + 1)
    }
    for(let n of arr){
        if(map.get(n) === 1){
            return n;
        }
    }
    // return {map};
    return null;
}

console.log(nonDuplicateArray(arr))


//////////////////////////////////////////////////////////////////////////////////////////////////

// ANOTHER METHOD

arr = [2,3,4,5,5,3,2,1,7,9]

function nonDuplicateArray(arr){
   const a = arr.filter((i) => arr.indexOf(i) === arr.lastIndexOf(i));
   return {a,first : a[0]};
    }
    


console.log(nonDuplicateArray(arr))
////////////////////////////////////////////////////////////////////////////////////////////////
// ANOTHER METHOD

arr = [2,3,4,5,5,3,2,1,7,9]

function nonDuplicateArray(arr){
   const a = arr.find((i) => arr.indexOf(i) === arr.lastIndexOf(i));
   return {a};
    }
    


console.log(nonDuplicateArray(arr))
////////////////////////////////////////////////////////////////////////////////////////////////

//SMALLEST NON DUPLICATE ELEMENT IN THE ARRAY

function nonDuplicateArray(arr){
    // const a = arr.sort();
    var a = arr.sort((x, y) => x - y);   // By default, .sort() converts elements to strings, so numbers might sort incorrectly (e.g. 10 before 2).To fix this, pass a comparator while sorting numbers
    for(let i=0;i<=a.length;i++){
        if(a[i-1] !== a[i] && a[i] !== a[i+1]){
            return a[i];
        }
    }
    return null;
}

console.log(nonDuplicateArray(arr))