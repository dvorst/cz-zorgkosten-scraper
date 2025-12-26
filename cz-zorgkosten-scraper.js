// visit: https://mijn.cz.nl/Zorgkosten

// get divs
divs_eigen_risico = document.querySelectorAll('div.eigenrisicoKolom_najVZW');
divs_zorgverlener = document.querySelectorAll('div.zorgverlenerKolom_HZxUSM');
console.log(divs);

tot = 0;
grp = {};
divs.forEach((div, index) => {
    // get text eigen risico
    x = div.textContent;

    // get text zorgverlener
    zorgverlener = divs_zorgverlener[index].textContent.trim();

    // remove euro sign
    x = x.replace('€', '')

    // remove spaces
    x = x.replace(/\s+/g, '')

    // convert comma to dot for conversion to float
    x = x.replace(',', '.');

    // convert to float
    x = parseFloat(x);

    // add to total
    tot += x;

    // add to group
    if (!grp[zorgverlener]) {
        grp[zorgverlener] = 0;
    }
    grp[zorgverlener] += x;
})

console.log("totaal eigen risico: ", tot);
console.log("totaal eigen risico per zorgverlener: ", grp);
