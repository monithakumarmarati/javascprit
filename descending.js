let numbers = [9, 2, 5, 1];
let numbersTwo = [9, 2, 5, 1];

numbers.sort(
    function(number1, number2){
        return number1 - number2;
    }
);

descendingOrder = numbersTwo.sort(
    function(number1, number2){
        return number2 - number1;
    }
)

console.log(numbers);
console.log(descendingOrder);