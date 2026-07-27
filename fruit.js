let fruit = "Mango";

console.log(fruit.length); //5

console.log(fruit.toUpperCase()); //MANGO

console.log(fruit.toLowerCase()); //mango

let secondFruit = "  Apple  ";

//trim function removes the "WHITESPACES"

console.log(secondFruit.trim());

let name = "Monitha Marati";

console.log(name.includes(" "));


let yogithaName = "Yogitha Marati";

updatedYogithaName = yogithaName.replace("Marati", "Challa"); //Yogitha Challa

console.log(updatedYogithaName);


let text = "Oyester";

console.log(text.slice(0, 6)); // 0 to 5
console.log(text.slice(1, 6)); // 1 to 5
console.log(text.slice(2, 5)); // 2 to 4

//split strings

let fruits = "Mango,Orange,Apple,Banana,Kiwi";

console.log(fruits.split(","))


//startsWith and endsWith

let word = "JavaScript";

console.log(word.startsWith("Java"));
console.log(word.startsWith("Python"));

console.log(word.endsWith("Script"));
console.log(word.endsWith("Ruby"));