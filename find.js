numbers = [10, 20, 30, 40, 50];

list = [];

numbers.find(
    function(number){
        if(number > 10){
            list.push(number);
        }
    }
);

console.log(list);