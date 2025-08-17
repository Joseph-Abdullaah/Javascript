// getters = special method that makes a property readable 
// setter = special method that makes a property writable

// they are to validate and modify a value when reading/writing a property

class Rectangle {

    constructor(width, height){
        this.width = width;
        this.height = height;

    }
    set width(newWidth){
        if (newWidth > 0){
            this._width = newWidth;
        }
        else{
            console.error("width must be a positive number")
        }
    }

    set height(newHeight){
        if (newHeight > 0){
            this._height = newHeight;
        }

        else {
            console.error("height must be a positive number")
        }
    }

    get width(){
        return `${this._width.toFixed(1)} cm`;
    }

    get height(){
        return `${this._height.toFixed(1)} cm`;
    }


    // we can access area as if it was a property with getter
    get area(){
        return (this._width * this._height).toFixed(1) + "cm^2";
    }
}

const rectangle = new Rectangle(2, 3);

// these width and height are wrote but not readable 

console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area);


rectangle.width = 10;
rectangle.height = 5;

console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area);