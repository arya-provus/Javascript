const arr=[1,2,3,4,5,6,7,8,9,10];
console.log("Actual numerical array: "+arr);

//reduce
        console.log("Finding maximum element from an array: ")
        const maxElement=arr.reduce(
            (acc,curr)=>
             acc=Math.max(acc,curr)
            ,0
        )
        console.log(maxElement);

//Map function
        console.log("Squares of every element in the array using map: ")
        const squareOfArr= arr.map((n)=>n*n);
        console.log(squareOfArr);

//filter
        console.log("Even numbers using filter: ")
        const evenNumbers=arr.filter((n)=> n%2==0);
        console.log(evenNumbers)




let arrOfObjects=[
    {
        name:"A",
        age:21,
        marks:89
    },

    {
        name:"B",
        age:25,
        marks:88
    },

    {
        name:"C",
        age:71,
        marks:98
    },

    {
        name:"D",
        age:24,
        marks:95
    },

    {
        name:"E",
        age:21,
        marks:78
    }
]

console.log("arrayOfObjects: ");
console.table(arrOfObjects);

console.log("adding new objects in array:")
arrOfObjects.push({
    name:"F",
    marks:34,
    age:19
},

{
    name:"G",
    marks:31,
    age:42
},

{
    name:"H",
    marks:43,
    age:87
},

{
    name:"I",
    marks:94,
    age:19
}
);

console.log("array after pushing some more elements: ")
console.table(arrOfObjects);


const nameOfMaxMarks=arrOfObjects.reduce(
    (acc,curr)=>
    {
        if(acc.marks>curr.marks){
            return acc;
        }else{
            return curr;
        }
    }
    ).name
console.log("person name with maximum markas:"+ nameOfMaxMarks)



console.log("persons who failed: ")

arrOfObjects.filter((x)=>{
    if(x.marks<35){return x;}
    
}).map((x)=>{console.log(x.name)})


// while(true){
//     console.log("1. see numerical array?");
//     console.log("2. see object array?");
//     console.log("3. find max from numerical array?");
//     console.log("4. find even elements from numerical array");
//     console.log("5. square the numbers and return the array of squared numbers");
//     console.log("6. see person name with maximum markas");
//     console.log("7. see persons who failed: ");
//     console.log("8. exit")
//     let x=Number(prompt("enter the option no: "));
//     switch (x)
//     {
//         case 8:
//             console.log("THANK YOU!!!!!")
//             break;

//         case 1:
//             console.log("Actual numerical array: "+arr);
//             continue;

//         case 2:
//             console.log("arrayOfObjects: ");
//             console.table(arrOfObjects);
//             continue;

//         case 3:
//             //reduce
//             console.log("Finding maximum element from an array: ")
//             const maxElement=arr.reduce(
//                 (acc,curr)=>
//                     acc=Math.max(acc,curr)
//                 ,0
//             )
//             console.log(maxElement);
//             continue;

//     }
//}


let original={
    name:"ABC",
    age:56,
    isDiabetic:true,
    medicines:["a","b","c"]
}
// shallow copy
let shallowUpdated=original;
console.log("original.name: "+original.name);
shallowUpdated.name="XYZ";
console.log("shalloUpdated.name: "+shallowUpdated.name);
console.log("original name has been changed: "+original.name)

//correct the name
original.name="ABC"
//deep copy
let deepUpdated={...original};
console.log("original.name: "+original.name);
deepUpdated.name="XYZ";
console.log("deepUpdated.name: "+deepUpdated.name);
console.log("original name has not been changed: "+original.name)


//preventing objects from mutating
Object.freeze(original);
original.newProperty="newProperty";//ignored
original.name="PQR";//ignored
console.log(original)

//callback functions
exitLoop=()=>{console.log("THIS IS A CALLBACK FUNCTION The loop has finished executing")}
let executeLoop=(exitLoop)=>{
    for(let i=0;i<5;i++){
        console.log("number: "+i);
    }
    exitLoop();
}
executeLoop(exitLoop);

//combining two functions:
//double of square of a function
let double=(n)=>n*2;
let squareOfNumber=(n)=>n*n;
let result=(n)=>double(squareOfNumber(n));
console.log("double of square of 4 is :"+result(4))
