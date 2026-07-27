let nums = [10, 15, 20, 25, 30, 35]

let even = nums.filter(
    function(number) {
        return number % 2 != 0;
    }
);


console.log(even)