//delete(it is not a method ,it is a operator to delete the array something)
// but index canot deleted.

//concat()
// to bind two array 
let a = [2, 3, 4, 5]
let b = [6, 7, 8, 9]
let c = a.concat(b);
console.log(c);

//sort
//its  sorting in alphabatically sorted
let number = [1, 12, 73, 4, 55]
number.sort()
console.log(number)
function sorting(a, b) {
    return a - b;
}
//foreach
// it used in some operation releted 
let d = [22, 344, 555, 566]
d.forEach.apply((element) => {
    console.log(element * element)


});
//array.from
let name = "lochan"
let newarray = array.from()
console.log(newarray)


// for in 
//for in loop is used in to obtain key value
let x=[2,3,4,4,5]
for(let i of x){
    console.log(x[i])
}


//for of
//for of value can be used to get the value from an array
let v=[4,6,,7,8,8,9,3]
for(let item of  v){
    console.log(item)
}
