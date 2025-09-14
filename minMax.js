a=[21,34,70,12,24,1]

function minMax(n){
    min = n[0],max = 0;
    for(i in n){
        if(n[i]>max){
            max = n[i]
        }
        if(n[i] < min){
            min = n[i]
        }
    }
    return {maximum: max, minimum: min };
}

console.log(minMax(a))

////////////////////////////////////////////////////////////////////////

a=[21,34,70,12,24,1]

console.log(Math.max(...a))
console.log(Math.min(...a))

///////////////////////////////////////////////////////////////////////

a=[21,34,70,12,24,1]

function minMAx(n){
    const max = n.reduce((a,b) => a > b ? a : b)
    const min = n.reduce((a,b) => a < b ? a: b)
    
    return {max : max,min: min}
}

console.log(minMAx(a))