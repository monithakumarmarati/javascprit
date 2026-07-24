let first = 0;

let second = 1;

let next = 0;

for(let i = 3; i <= 10; i++){
    next = first + second;
    console.log(next);
    first = second;
    second = next;

}