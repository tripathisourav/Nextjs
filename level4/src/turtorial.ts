let a:number;
a=90;

let b:string;
b="Hello World";

let c:boolean;
c=true;


let d:any;
d=90;
d="Hello World";
d=true;
// in js every variable can hold any type of value but in typescript we have to define the type of variable and it can hold only that type of value.
// every variable in js is any type


let array:number[]=[1,2,3,4,5];
let array1:string[]=["Hello","World"];
let array2:boolean[]=[true,false,true];


let arr:[number,string,boolean];
arr=[90,"Hello World",true];
// here we have defined a tuple type variable arr which can hold only 3 values of type number, string and boolean in that order.

enum Color{
    Red,
    Green,
    Blue
}
// here we have defined an enum type Color which can hold only 3 values Red, Green and Blue.


let array3:Array<number>=[1,2,3,4,5];


function add(a:number,b:number):number{
    return a+b;
}

const result=add(10,20);

function printName(name:string):void{
    console.log(name);
}


// optional and default parameters in typescript

function printDetails(name:string,age?:number):void{
    console.log(`Name: ${name}`);
    if(age){
        console.log(`Age: ${age}`);
    }   
}

function printDetails1(name:string,age:number=30):void{
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
}


// type declaration in typescript

type Person={
    name:string,
    age:number,
    isMarried:boolean
}

// type inference in typescript

let num=89;

// num="string"; // error because num is inferred as number type


// type alias in typescript

let e:number|string|boolean;
e=90;
e="Hello World";
e=true;
// here we can assign any type of value to variable e because we have defined it as union type of number, string and boolean.

type Employee={
    name:string,
    age:number,
    isMarried:boolean
}

type Employee1=Employee & {
    salary:number
}

type Employee2=Employee | {
    salary:number
}


let emp:Employee1={
    name:"John",
    age:30,
    isMarried:true,
    salary:50000 //necessary because Employee1 is intersection type of Employee and {salary:number}
}

let emp1:Employee2={    
    name:"John",
    age:30,
    isMarried:true,
    salary:50000 // optional because Employee2 is union type of Employee and {salary:number}
}

let emp2:Employee2={    
    name:"John",
    age:30,
    isMarried:true,
}


type mathFn = (a:number,b:number)=>number;

let add1:mathFn=(a,b)=>{
    return a+b;
}

interface Person1{
    name:string,
    age:number,
    isMarried:boolean
    readonly address?:string
}

const person:Person1={
    name:"John",
    age:30,
    isMarried:true,
    address:"123 Main St"
}

// extends

interface Employee3 extends Person1{
    salary:number
}


// diff b/w interface and type alias in typescript

// interface can be extended but type alias cannot be extended

// interface is only for object types but type alias can be used for any type

// & is used for combining types extends is used for extending interfaces

type A = {
    a:number
}

type B = {
    b:string
}

type AB = A & B; // combining types

interface C{
    c:boolean
}

interface D extends C{
    d:string
}

const obj:AB={
    a:10,
    b:"Hello"
}

const obj1:D={
    c:true,
    d:"World"
}


// generics
function hello<T, P>(a:T, b:P):P{
return b;
}

hello(3, "Hello World");


let an:user = {
    name:"Sourabh"
}