console.log("AsyncAwait running");
//ASYNC
//Async function always return a promise    --->    If you are returning a value from the function, the value will be wrapped 
//              into promise and the resulting promise will be automatically returned
async function getData(){
    return "this is text returned and it will be wrapped in promise";
}

const data=getData();
console.log("return value from a async function: ",data);
const dataResult= data.then((res)=>{console.log("result from promise using a then function: ",res)})

const p=new Promise((resolve,rejecct)=>{
    resolve("the value resolved from promise!")
});
const q=p.then((res)=>{console.log(res)});
console.log(typeof(q)); //object

//AWAIT
//Async and await together are used to handle promises      --> WHY?  -->       To avoid following situation where promises take time to resolve or reject hence 
//          await is used

const pr=new Promise((resolve,rejecct)=>{
    resolve("the value resolved from promise!")
});

const prr=pr.then((res)=>{
    console.log(res);
});
console.log("this line will execute first!");



//await can only be used inside a async function

//await makes JS engine appears to wait until the promise is resolved and then the execution moves toward the next line.

    const prom1=new Promise((resolve,rejecct)=>{
    setTimeout(()=>resolve("the value resolved from promise!"),5000)
    });
    const prom2=new Promise((resolve,rejecct)=>{
    setTimeout(()=>resolve("the value resolved from promise!"),5000)
    });

    async function handlePromise(){
        console.log("hello world before prom1!");   //after this line all the remaining code will be printed once
        const p1= await prom1;
        console.log("handling (printing) promise using async and await: ",p1);
        console.log("hello world after prom 1!")

        console.log("hello world before prom2!");
        const p2= await prom2;
        console.log("handling (printing) promise using async and await: ",p2);
        console.log("hello world after prom2!")

    }
    handlePromise();




    const prom12=new Promise((resolve,rejecct)=>{
    setTimeout(()=>resolve("the value resolved from promise!"),15000)
    });
    const prom22=new Promise((resolve,rejecct)=>{
    setTimeout(()=>resolve("the value resolved from promise!"),5000)
    });

    async function handlePromise2(){
        console.log("hello world before prom12!");   //after this line all the remaining code will be printed once prom12 resolves/rejects and get into p12
        //if time(prom1>prom2 ){everything below will execute at once after prom1 is resolved}
        // else {after above statement, prom1 will be executed and below lines will be printed and js will wait untill this line {const p22= await prom22;} }

        const p12= await prom12;
        console.log("handling (printing) promise using async and await: ",p12);
        console.log("hello world after prom 12!")
            
        console.log("hello world before prom22!");
        //if(p2 takes more time){below lines will wait executing but above will be executed before only}
        const p22= await prom22;
        console.log("handling (printing) promise using async and await: ",p22);
        console.log("hello world after prom22!")

    }
    handlePromise2();
    console.log("after handlePromise2")

//FETCH Function
//how fetch works? -->  it returns promise and when the promise is resolved it gives a Response {readable stream} 
//          when response is converted into JSON format {Response.json()} it is also a promise, when it is resolved, then it gives the JSON value

//ERROR HANDLING
//
