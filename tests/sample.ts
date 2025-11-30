//import { createDiffieHellmanGroup } from "crypto";
import { add } from "cypress/types/lodash";

class firstScript{

name: string;
age: number;
city: string;
address: string;

constructor (name:string, age:number, city:string, address:string){
    this.name = name;
    this.age = age;
    this.city = city
    this.address = address
}

details(): string{
    return ("The details are as follow : " + this.name + this.age + this.city + this.address);
    
}
}

const obj1 = new firstScript("Rahul Jaiswal",32,"Pune","Tingare Nagar, Pune");
console.log(obj1.details());