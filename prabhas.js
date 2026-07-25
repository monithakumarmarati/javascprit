let movieGross = [{
    name: "Baahubali 2",
    gross: 1850,
    director : "SS Rajamouli",
    language : "Telugu"
},
{
    name: "Pushpa 2",
    gross: 1700,
    director : "Pushpa"
},
{
    name: "RRR",
    gross: 1350,
    director : "SS Rajamouli"
},
{
    name: "Kalki",
    gross: 1100,
    director : "Nag Ashwin"
}
]


for(let i = 0; i < movieGross.length; i++){
    console.log("Movie name is : " + movieGross[i].name + " and its collections is : " + movieGross[i].gross)
    console.log(movieGross[i].director);
}

movieGross[2].director = "Sukumar";

console.log("--------After----------\n");

for(let i = 0; i < movieGross.length; i++){
    console.log("Movie name is : " + movieGross[i].name + " and its collections is : " + movieGross[i].gross)
    console.log(movieGross[i].director);
}


//delete a property
delete movieGross[0].language