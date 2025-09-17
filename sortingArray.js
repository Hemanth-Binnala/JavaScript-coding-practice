arr = [12,35,80,224,80,85]


//////////////// SORT THE ARRAY BY REMOVING DUPLICATE ELEMENTS WITHOUT EFFECTING THE ORIGINAL ARRAY/////////////////////////////////// 

function sortArr(a){
    let b = [...new Set(a)]
    for(let i=0;i<b.length;i++){
        for(let j=i+1;j<b.length;j++){
            if(b[i] > b[j]){
                let temp = b[i]
                b[i] = b[j]
                b[j] = temp
            }
        }
    }
    return {"sorted array": b, "second Largest": b[b.length - 2]};
}

console.log(sortArr(arr));

/////////////////////////////////////SORTING THE ORIGINAL ARRAY///////////////////////////////////////////////////

arr = [12,35,80,224,80,85]

function sortArr(a){
    for(let i=0;i<a.length;i++){
        for(let j=i+1;j<a.length;j++){
            if(a[i] > a[j]){
                let temp = a[i]
                a[i] = a[j]
                a[j] = temp
            }
        }
    }
    return {"sorted array": a};
}

console.log(sortArr(arr));