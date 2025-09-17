function throttle(fn, delay) {
  let last = 0; // track last execution time
  return function(...args) {
    const now = Date.now();
    if (now - last >= delay) {
      last = now;
      fn.apply(this, args);
    }
  };
}
const log = throttle(() => console.log("Scroll:", Date.now()), 1000);

// simulate rapid calls
setInterval(log, 200); 