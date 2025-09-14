function deepClone(obj){
    return cloned = JSON.parse(JSON.stringify(obj));
}

const original = {a:12,b:23,c:{d:22}};
const copy = deepClone(original);
console.log(copy.c.d)
copy.c.d = 99
console.log(copy.c.d)
console.log(original.c.d)
