const segitiga = 5;

for (let i = 1; i <= segitiga; i++) {
    let pola = "";
    for (let j = 1; j <= segitiga - i; j++) {
        pola += " ";
    }
    for (let k = 1; k <= i; k++) {
        pola += "* ";
    }

    console.log(pola);

}
    console.log("=========")



// persegi

for ( let i = 0; i<5 ; i++){
    let persegi = ""
    for (let j = 0; j<5; j++){
        if (i ===0 ||  i === 4 || j === 0 || j === 4){
            persegi += "* "
        }else {
            persegi += "  "
        }
    }
    console.log(persegi)

} 
    console.log("=========")


//checkbox 

const sisi = 5

for (let i = 0; i<sisi; i++){
    let checkbox = ""

    for(let j = 0; j<sisi; j++) {
        if( i === 0 || i === sisi - 1 || j === 0 || j === sisi -1 || i === j || i + j === sisi -1){
            checkbox += "* "
        }else {
            checkbox += "  "
        }
    }
    console.log(checkbox)

}
    console.log("=========")


//segitiga siku terbalik

const siku = 5;

for (let i = 0; i < siku; i++) {
    let pola = "";
    for (let j = 0; j < siku - i; j++) {
        pola += "* ";
    }

    console.log(pola);

}

