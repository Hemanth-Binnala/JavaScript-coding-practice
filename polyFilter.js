if (!Array.prototype.myFilter) {
  Array.prototype.myFilter = function(callback, thisArg) {
    if (this == null) {
      throw new TypeError("Cannot read property 'myFilter' of null or undefined");
    }
    if (typeof callback !== "function") {
      throw new TypeError(callback + " is not a function");
    }

    let O = Object(this);
    let len = O.length >>> 0;
    let result = [];

    for (let i = 0; i < len; i++) {
      if (i in O) {
        if (callback.call(thisArg, O[i], i, O)) {
          result.push(O[i]);
        }
      }
    }

    return result;
  };
}
