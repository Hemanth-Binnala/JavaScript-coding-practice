const person = {
    firstName : 'Hemanth',
    lastName  : 'sai',
    fullName  : function (){
        return this.firstName + " " + this.lastName;
        
    },
    details : function (city, state){
        return this.firstName + " " + city + " " + state + " " + this.lastName
    }
}

const person2 = {
    firstName:'bubu',
    lastName:'dudu'
}
const per = {
    firstName:'tom',
    lastName:'jerry'
}

console.log(person.fullName())
console.log(person.fullName.call(person2))
console.log(person.fullName.call(per))
console.log(person.details.call(person2, 'bubu','world'))
console.log(person.details.call(per))
console.log(person.details.call(per, 'cartoon','network'))