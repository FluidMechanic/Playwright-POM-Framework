class basic{

    schoolName: string ="Ryan International";
    location: string = "Gurgaon";
    stundentName:string;
    standard: number;

    constructor (studentName:string,standard:number){
      
        this.stundentName = studentName;
        this.standard = standard;

    }

    stundentDetails(): void{

        console.log("The details of the Student are as follow: " ,this.schoolName, this.location, this.stundentName, this.standard); 
    }
}

/*class update extends basic{

    age: number;

    constructor(age:number){
        super(studentName:string,standard:number);
        this.age = age;
    }

}*/

const obj1 = new basic("Rahul Jaiswal", 10);
obj1.stundentDetails()
const obj2 = new basic("Amarjeet Jaiswal", 12);
obj2.stundentDetails();
