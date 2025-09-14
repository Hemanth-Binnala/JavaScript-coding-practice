// function task1(){
//     setTimeout(()=>console.log('task1'),3000)
// }

// function task2(){
//     setTimeout(()=>console.log('task2'),1000)
// }

// function task3(){
//     setTimeout(()=>console.log('task3'),2000)
// }

// function task4(){
//     setTimeout(()=>console.log('task4'),1500)
// }

function task1(callback){
    setTimeout(()=>{console.log('task1');callback()} ,3000)
}

function task2(callback){
    setTimeout(()=>{console.log('task2');callback()},1000)
    
}

function task3(callback){
    setTimeout(()=>{console.log('task3');callback()},2000)
    
}

function task4(callback){
    setTimeout(()=>{console.log('task4');callback()},1500)
    
}

task1(() => {
    task2(() =>{
        task3(() =>{
            task4(() =>{
                console.log("all completed")
            })
        })
    })
})

//////////////////////To overCome Callback hell we have promise and async/await

///////////////with Promsise

function task1(){
    return new Promise(resolve => {
        setTimeout(()=>{
            console.log('task1')
            resolve()
        },3000)
    })
}

function task2(){
    return new Promise(resolve => {
        setTimeout(()=>{
            console.log('task2')
            resolve()
        },1000)
    })
}

function task3(){
    return new Promise(resolve => {
        setTimeout(()=>{
            console.log('task3')
            resolve()
        },1500)
    })
}
function task4(){
    return new Promise(resolve => {
        setTimeout(()=>{
            console.log('task4')
            resolve()
        },2000)
    })
}

// task1()
// task2()
// task3()
// task4()
task1()
    .then(()=>task2())
    .then(() => task3())
    .then(()=>task4())
    .then(()=> console.log('all Done'))

////////////////////////using await/async
async function runAll(){
    await task1();
    await task2();
    await task3();
    await task4();
}
runAll()

/////////////////////////CALLBACK EXAMPLE PRACTICE///////////////
function validateInput(callback) {
  setTimeout(() => {
    console.log("Validating user input...");
    callback();
  }, 1000);
}

function checkUserExists(callback) {
  setTimeout(() => {
    console.log("Checking if user exists...");
    callback();
  }, 1000);
}

function saveUser(callback) {
  setTimeout(() => {
    console.log("Saving user to database...");
    callback();
  }, 1000);
}

function sendWelcomeEmail(callback) {
  setTimeout(() => {
    console.log("Sending welcome email...");
    callback();
  }, 1000);
}

// Validating user input...
// Checking if user exists...
// Saving user to database...
// Sending welcome email...
// Registration Complete
validateInput(() => {
   checkUserExists(() => {
      saveUser(() => {
          sendWelcomeEmail(() => {
              console.log('Registration Complete')
          })
      }) 
   }) 
})
