const people = ["murat polat 23827382738 05075444233 diyarbakır mebre", "aydın bitlis 283728323 50752773287 muğla egm", "efe arda han 79384092137 5076668977 mersin saglik bakanligi"];

// sözlük -> dictionary -> key:value -> object -> nesne -> json

// array -> dizi 
// console.log("Gösterim 1: ", people[2]);

// SELECT name, surname FROM people WHERE ID = "23827382738";

const kisi2 = {
    name: "Aydın",
    surName: "Bitlis",
    id: 283728323,
    phone: 50752773287,
    birthPlace: "Muğla",
    company: "EGM"
};

const kisi3 = {
    name: "Efe Arda",
    surName: "Han",
    id: 79384092137,
    phone: 5076668977,
    birthPlace: "Mersin",
    company: "Sağlık Bakanlığı"
};

const kisiler = [
    { 
        name: "murat",
        surName: "polat", 
        id: 23827382738, 
        phone: 905075444203, 
        birthPlace: "Diyarbakır", 
        company: "Mebre"
    }, 
    kisi2, 
    kisi3
];

// console.log("Gösterim 2", kisiler[2]);

// integer -> tam sayı -> integer'ın kısaltması olan i harfini kullanıyoruz genelde.


i = 0; i < 8; i++
// ilk döngü    -> i = 0 -> 0 < 8 -> Merhaba Murat
// ikinci döngü -> i = 1 -> 1 < 8 -> Merhaba Murat
// üçüncü       -> i = 2 -> 2 < 8 -> Merhaba Murat
// dördüncü     -> i = 3 -> 3 < 8 -> Merhaba Murat
// besinci      -> i = 4 -> 4 < 8 -> Merhaba Murat
// altıncı      -> i = 5 -> 5 < 8 -> Merhaba Murat
// yedinci      -> i = 6 -> 6 < 8 -> Merhaba Murat
// sekizinci    -> i = 7 -> 7 < 8 -> Merhaba Murat
// dokuzuncu    -> i = 8 -❌> 8 < 8 XXXXXX
for (let i = 0; i < 489; i++) {
//    console.log(i, "Merhaba Murat");
}

for (let i = 0; i < 13; i++) {
//    console.log("------")
//    console.log(i);
}



for (let i = 0; i < kisiler.length; i++) {
    //console.log(kisiler[i].name + " " + kisiler[i].surName);
}

console.log("---------------------------------------------");

for (let i = 0; i < kisiler.length; i++) {
   if(kisiler[i].id == 79384092137) {
    console.log("Hoş geldin", kisiler[i].name);
   }
}