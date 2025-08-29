// THIS 
// this itu sama saja dengan window(object global)
console.log(this === window);

// contoh penggunaan this pada setiap cara membuat obj
// 1. function declaration
function halo(){
    console.log(this);
    console.log("halo");
}
// this mengembalikan object global
this.halo();


// 2. object literal
var obj = {a : 10, nama : "fatur"};
obj.hi = function(){
    console.log = function(){
        console.log(this);
        console.log("halo");
    }
}
// this mengembalikan object yg bersangkutan
obj.hi();


// 3. constructor
function Hello(){
    console.log(this);
    console.log("hello")
}
// this mengembalikan obj yg baru dibuat (new = baru)
new Hello();