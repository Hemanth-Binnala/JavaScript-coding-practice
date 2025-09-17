function add(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}

console.log(add(3)(4)(5));

//////////////////////////////////////////////////////////////////////////////////////////////////////

function add(x){
    let sum = x;
    function inner(y){
        if(y === undefined){
            return sum;
        }
        sum += y;
        return inner;
    }
    return inner;
}

console.log(add(3)(4)(5)());
console.log(add(2)(3)(4)());
console.log(add(10)(20)()); 
console.log(add(5)()); 

////////////////////////////////////////////////////////////////////////////////////////////

function add(...args){
    let sum = args.reduce((a,b) => a+b,0)
    
    function inner(...nextArgs){
        if(nextArgs.length === 0){
            return sum;
        }
        sum += nextArgs.reduce((a,b) => a+b,0)
        return inner;
    }
    return inner;
}

console.log(add(2, 3)(4, 5)(6)());  // → 20
console.log(add(10)(20, 30)(40, 50, 60)()) // → 210
///////////////////////////////////////////////////////////////////////////////


// it does NOT immediately execute inner.
// It simply returns a reference to the function inner so that the caller can execute it later.

// function outer() {
//   function inner() {
//     console.log("I am inner!");
//   }
//   return inner; // returns the function, not the result
// }

// const fn = outer(); // fn now holds reference to inner
// fn(); // ✅ executes inner
