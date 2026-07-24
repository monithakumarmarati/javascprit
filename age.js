let age = 17; // number (int) data type
let hasLicense = false; // boolean data type

if (age >= 18){
    if(hasLicense){
        console.log("I can drive a vehicle");
    }
    else{
        console.log("I cannot drive");
    }
}
else{
    console.log("I am a minor");
}



let age = 16;

// we can do it using "CONDITIONAL OPERATOR"

age >= 18 ? console.log("Major") : console.log("Minor");