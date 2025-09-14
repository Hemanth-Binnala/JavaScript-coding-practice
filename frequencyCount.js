a = "appleaaalllleeeezzsatdsu"

function Frequency(n){
    const freq = new Map();
    for(let i in n.split('')){
        freq.set(n[i],(freq.get(n[i])|| 0) + 1)
    }
    return freq;
}

console.log(Frequency(a));

///////////////////////////////////////////////////////////////////////////

a = "appleaaalllleeeezzsatdsu"

function Frequency(n){
    const freq = {}
    for(let i in n.split('')){
        freq[n[i]] = (freq[n[i]] || 0) + 1
    }
    return freq;
}

console.log(Frequency(a));

////////////////////////////////////////////////////////////////////////

a = "appleaaalllleeeezzsatdsu"

function Frequency(n){
    const freq = {}
    for(let char of n){                     ////////////// for(let num of n){  FOR NUMBERS USE COMMENTED ONE 
        freq[char] = (freq[char] || 0) + 1
    }
    return freq;
}

console.log(Frequency(a));