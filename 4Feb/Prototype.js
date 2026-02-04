let hello=()=>{
    return "Hello! GM!!!";
}

// console.log(hello())
// console.log(hello.__proto__)
// console.log(hello.__proto__.__proto__.__proto__)

//instance.__proto__=class.prototype
// __proto__ of an object is the prototype of the class of the same object
// o.__proto__=c.prototype
// class c ki saari properties object o mein aa jayengi as o.__proto__ is c.prototype
let x=true;
//console.log(x.__proto__)

//PROPERTY SHADOWING

function person(name){
this.name=name,
this.age=25,
this.greet="greetings, I am "+this.name;
}

person.prototype.sayHello= function(){
    return "hello from person.prototye.sayHello by " +this.name;
    //return "";
}
person.prototype.greet= function(){
    return "greetings from person.prototype.greet by "+this.name;
}

const ABC=new person("ABC");
console.log(ABC.sayHello())
console.log(ABC.greet);

//deleting ABC.greet
delete ABC.greet;
console.log("After deleting ABC.greet")
console.log(ABC.greet());

//JavaScript looks for a property first on the instance and then on the prototype, Why?
//1. SPECIALIZATION i.e OVERRIDING          {It allows specific objects to have unique behaviors that differ from the
//          "default" provided by the prototype.}
//2. SPEED          {It's easy and fastest way to search locally in instance than searching in prototype everytime}
//3. MEMORY EFFICIENT       {Prototypes hold shared memory for functions and properties while instances has memory only for unique 
//          ones}
// CONCEPTUALLY ~ overrriding in java   {technically not}

//PROTOTYPE VS __PROTO__
//Prototype is the actual blueprint whom instance's __proto refers to       {only funcions has prototypes}
//__proto__ is the link to the prototype {parent prototype}     {all objects has __proto__}
//obj.__proto__===class.prototype   -->true
//eg. a reciepe book and family bloodline   -->    recipe book is Prototype and Bloodline is __proto__ while a individual 
// from the family is an instance



//SPREAD OPERATOR ...
//used for
//  1. merging
//  2. copying-->deep copy
//  3 .expanding

//ARRAY DESTRUCTURING
let arr=[1,3,4,5,6,7,8,9,10]
const[element1,element2]=arr;
const lastElement=arr[arr.length-1];
console.log("lastElement: "+lastElement);
console.log("element1: "+element1+" ; element2: "+element2);

//OBJECT DESTRUCTURING
let obj={
    name:"ABC",
    age:24,
    designation:"sr.software engg",
    department:"computer Engg",
    weight:72,
    salary:"35 LPA"
}
console.log("obj['age']: "+obj['age']);
const {name:nameOfEmployee, age}=obj;
console.log("nameOfEmployee: "+nameOfEmployee);
console.log("age: "+age);

