const p1 = {
    fN : 'Hemanth',
    lN : 'sai',
    fuNa : function () {
        return this.fN + this.lN
    },

}

const p2 = {
    fN : 'jack',
    lN : 'sparrow'
}

let fullName = p1.fuNa.bind(p2)

console.log(p1.fuNa())
console.log(p1.fuNa.bind(p2)())
console.log(fullName())

// also used in callback

const person = {
  firstName:"John",
  lastName: "Doe",
  display: function () {
    let x = document.getElementById("demo");
    x.innerHTML = this.firstName + " " + this.lastName;
  }
}

let display = person.display.bind(person);
setTimeout(display, 3000);