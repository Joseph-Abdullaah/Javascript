// Static = keyword the defined the properties or methods 
//          in the class but not in the object
//          it can be accessed directly in the class
//          (class owns anything static, not the objects)


class MathUtils {
    static pi = 3.14
    static getDiameter(radius){
        return radius * 2;
    }

    static getCircumference(radius){
        return 2 * this.pi * radius;
    }

    static getArea(radius){
        return this.pi * radius**2;
    }
}

// you dont need to create new object like this

const mathUtil = new MathUtils();
console.log(mathUtil);

console.log(MathUtils.pi); // you can access the property by class name
                           // directly without creating an
                        

console.log(MathUtils.getDiameter(5));                           
console.log(MathUtils.getCircumference(5))
console.log(MathUtils.getArea(5));





class User {
    
    static count = 0;

    constructor(username){
        this.username = username;
        User.count++
    }


}

user1 = new User("joseph");
console.log(user1.username);
console.log(User.count)

// you can not dot this 

console.log(user1.count)   // you can not access the static property
                           // because it belongs to the class not the object





