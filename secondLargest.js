a=[21,34,70,12,24,224,220,225]

function secondLargest(n){
    return n.sort((x,y) => x-y)[a.length-2];
}

function secondLargest(n){
    let first = -Infinity,second = -Infinity
    
    for(let num of n){
        if(num > first){
            second = first
            first = num;
        }
        else if(num > second && num < first){
            second = num
        }
    }
    return second;
}

console.log(secondLargest(a))
