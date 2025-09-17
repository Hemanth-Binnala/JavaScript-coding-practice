function memoization(fn){
    let cache = {};
    return function(n){
        if(n in cache){
            console.log("from cache")
            return cache[n];
        }
        result = fn(n)
        cache[n] = result;
        return result;
    }
}

function factorial(n){
    if(n===0 || n == 1) return 1;
    return(n*factorial(n-1));
}

const memo = memoization(factorial);

console.log(memo(5));
console.log(memo(6));
console.log(memo(5));