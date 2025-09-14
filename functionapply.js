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
console.log(person.fullName.apply(person2))
console.log(person.fullName.apply(per))
console.log(person.details.apply(person2,[ 'bubu','world']))
console.log(person.details.apply(per))
console.log(person.details.apply(per, ['cartoon','network']))
console.log(person.details.apply(per, ['cartoon','network','sai']))
