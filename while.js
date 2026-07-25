let marks = [94, 91, 90, 81, 99, 100]

console.log(marks[1])
console.log(marks[5])

marks[3] = 95

console.log(marks[3]) // Maths marks updated

console.log(marks.length) // Size of array



let movieGross = [1890, 1700, 1350, 1100, 700]


//for loop
for(let i = 0; i < movieGross.length; i++){
    console.log("Movie Gross is : " + movieGross[i]);
}


// for..of loop

for (let j of movieGross){
    console.log(j);
}


//push()
movieGross.push(460)

for(let i = 0; i < movieGross.length; i++){
    console.log(movieGross[i]);
}



//pop() 

movieGross.pop()
console.log("After Poppoing");
for(let i = 0; i < movieGross.length; i++){
    console.log(movieGross[i]);
}