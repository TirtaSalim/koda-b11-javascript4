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