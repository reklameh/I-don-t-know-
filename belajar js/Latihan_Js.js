// Buat perulangan angka 1–20, tetapi lewati angka 7 dan 15.

for (let i = 1; i <= 20; i++) {
    if (i === 7) {
        continue;
    }

    if (i === 15){
        continue;
    }

    console.log(i);
}

 console.log("————————");


// Buat perulangan angka 1–30. Jika angka mencapai 20, hentikan perulangannya.

for (let i = 1; i <= 30; i++) {
    if (i === 20) {
        break;
    }

    console.log(i)
}


console.log("——————————");

for (i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        continue;
    }

    if (i === 35) {
        break;
    }

    console.log(i)
}