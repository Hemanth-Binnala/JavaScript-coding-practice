
if(!Array.prototype.myMap){
    Array.prototype.myMap = function(callback,thisArg){
    
    if(this == null){
        throw new TypeError("cannot read properties of null or undefined")
    }
    
    if(typeof callback !== "function"){
        throw new TypeError(callback + " is not a function")
    }
    let result = []
    let o = Object(this);
    let len = o.length >>>  0;
    
    for(let i=0; i< len;i++){
        if(i in o){
         result[i] = callback.call(thisArg,o[i],i,o)   
        }
    }
    return result;
    };
}

const arr = [1,2,3,4,5]

const numbers = arr.myMap(function(n){
    return n*2;
});

const numbers1 = arr.myMap(n => n + 3);

console.log(numbers)
console.log(numbers1)