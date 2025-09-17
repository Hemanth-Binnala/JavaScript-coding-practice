a1 = [1,2,3,4]
a2 = [3,4,5,6]

function intersectionArray(arr1,arr2){
    return arr1.filter(num => arr2.includes(num))  
}

console.log(intersectionArray(a1,a2));

///////////////////////////////////////////////////////////////////////////////////////

a1 = [1,2,2,2]
a2 = [2,2]

function intersectionArray(arr1,arr2){
    return [...new Set(arr1)].filter(num => arr2.includes(num))  
}

console.log(intersectionArray(a1,a2));

////////////////////////////////////////////////////////////////////////////////////

function intersection(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  const result = [];

  for (let num of set1) {
    if (set2.has(num)) {
      result.push(num);
    }
  }

  return result;
}

console.log(intersection([1,2,2,2], [2])); 
//////////////////////////////////////////////////////////////////////////////////////////////////////

function intersectionWithDuplicates(arr1, arr2) {
  const countMap = {};

  for (let num of arr1) {
    countMap[num] = (countMap[num] || 0) + 1;
  }
    console.log(countMap)
  const result = [];
  for (let num of arr2) {
    if (countMap[num] > 0) {
      result.push(num);
      countMap[num]--; // decrease count
    }
  }
  return {count: countMap,result};
}

console.log(intersectionWithDuplicates([1,2,2,2,2,3], [2,2,2,4]));
