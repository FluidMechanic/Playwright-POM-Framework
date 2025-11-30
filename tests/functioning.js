var basic = /** @class */ (function () {
    function basic(studentName, standard) {
        this.schoolName = "Ryan International";
        this.location = "Gurgaon";
        this.stundentName = studentName;
        this.standard = standard;
    }
    basic.prototype.stundentDetails = function () {
        console.log("The details of the Student are as follow: ", this.schoolName, this.location, this.stundentName, this.standard);
    };
    return basic;
}());
/*class update extends basic{

    age: number;

    constructor(age:number){
        super(studentName:string,standard:number);
        this.age = age;
    }

}*/
var obj1 = new basic("Rahul Jaiswal", 10);
obj1.stundentDetails();
var obj2 = new basic("Amarjeet Jaiswal", 12);
obj2.stundentDetails();
