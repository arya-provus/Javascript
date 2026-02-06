//Summary:
// promises defn, Immutability,states, overcoming the drawbacks of callback function, reducing callback hell, .then() 
// method with promise, Promise API's, 



//PROMISES
//Promise is 
//          an object with some daa filled in it
//          an object representing the eventual completion/failure of an asynchronous operation
//It uses .then() function to immediatly execute the callback function that is passed in .then method as an argument.
//Three states in promises: 1.Pending
//                          2.fullfilled
//                          3.rejected
// Promise objects are immutable
//  .catch() --> handling the error

//fetch() --> an API given by browser to to make the external calls
//        --> returns a promise

//PROMISE CHAINING
//  .then()
//  .catch()

const p1= new Promise((resolve,reject)=>{
        //setTimeout(()=>{resolve("  P1 success!!  ")},1000);
        setTimeout(()=>{reject("  P1 reject!!  ")},1000);
    });

    const p2= new Promise((resolve,reject)=>{
        //setTimeout(()=>{resolve("  P2 success!!  ")},5000);
        setTimeout(()=>{reject("  P2 reject!!  ")},5000);
    });

    const p3= new Promise((resolve,reject)=>{
        setTimeout(()=>{reject("  P3 reject!!  ")},3000);
        //setTimeout(()=>{resolve("  P3 success!!  ")},3000);
    });


//PROMISE API's

//      1. Promise.all([<iterable of promises>])  --->  Parallel API call  -->   multiple promises together
//              --> returns an array of result of all the promises  {waits for all of them to finish} {as soon as one of them gets 
//                  rejected/fails promise.all throws error}

    
    Promise.all([p1,p2,p3])
            .then((res)=>{console.log("result of promise.all:  : ",res)})
            .catch((err)=>{console.log("result of promise.all: error occured and it was ",err)})


//      2. Promis.allSettled([<iterable of promises>])  --->  same as promise.all but error handling is different.
//              --> returns the array of inividual results of the promises
    Promise.allSettled([p1,p2,p3])
            .then((res)=>{
                console.log("result of promise.allSettled: ",res)
            })
            .catch((err)=>{console.log("result of promise.allSettled: error occured and it was ",err)})
//      3. Promise.race([<iterables of promises>]) ---> returns the value of first SETTLED promise does'nt matter if the result 
//                  is rejected or resolved
    Promise.race([p1,p2,p3])
            .then((res)=>{console.log("result of promise.race: ",res)})
            .catch((err)=>{console.log("result of promise.race: error occured and it was ",err)})

//      4. Promise.any([<iterable of promises>]) ---> returns the value of first SUCCESS promise    {If all promises fails, 
//                 it will return aggregated error}    
    
    Promise.any([p1,p2,p3])
            .then((res)=>{
                console.log("result of promise.any: ",res)
            })
            .catch((err)=>{console.log("result of promise.any: error occured and it was ",err)})


