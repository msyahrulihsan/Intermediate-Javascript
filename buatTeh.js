const buatTeh = (gula) => {
    return new Promise((resolve, reject) => {
        console.log("Sedang merebubs air... (Tunggu 2 detik)");
        setTimeout(() => {
            if (gula === "Gula Batu") {
                resolve("Teh Gula Batu siap dinikmati!");
            } else {
                reject("Maaf, stok gula habis");
            }
        }, 2000);
    });
};


buatTeh("Gula Merah")
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });