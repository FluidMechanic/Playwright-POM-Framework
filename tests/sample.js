"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var firstScript = /** @class */ (function () {
    function firstScript(name, age, city, address) {
        this.name = name;
        this.age = age;
        this.city = city;
        this.address = address;
    }
    firstScript.prototype.details = function () {
        return ("The details are as follow : " + this.name + this.age + this.city + this.address);
    };
    return firstScript;
}());
var obj1 = new firstScript("Rahul Jaiswal", 32, "Pune", "Tingare Nagar, Pune");
console.log(obj1.details());
