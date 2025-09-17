function customDebounce(fn,delay){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this,args),delay);
        
    }
}

const log = customDebounce((log) => console.log(log),1000);
console.log("sai")
log("h");
log("he");
log("hel");
log("hell");
log("hello"); // ✅ Only this runs after 1s