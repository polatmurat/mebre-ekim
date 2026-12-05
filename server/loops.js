function listItemCreator(isimler) {
    let memberList = isimler.split(" ");

    for(let i = 0; i < memberList.length; i++) {
        memberList[i] = "<li>" + memberList[i] + "</li>";
    }

    return memberList;
}

let liWrappedList = listItemCreator("Murat Berat Hakan Salih");

console.log(liWrappedList);






// html
// css - tailwindcss
// input alımı
// render
// output
