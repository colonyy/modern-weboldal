function udvozlo() {
    document.getElementById("szoveg").innerHTML = "A JavaScript működik! A gomb megnyomására megváltozott ez a szöveg!";
}

function koszontes() {
    nev=document.getElementById("inputmezo").value
    document.getElementById("szoveg2").innerHTML = "Szia, " + nev + "!";
}

function sport() {
    document.getElementById("szoveg3").innerHTML = "A sport fejleszti az állóképességet és a kitartást.";
}

function zene() {
    document.getElementById("szoveg3").innerHTML = "A zene kikapcsol, szórakoztat és hangulatot teremt.";
}

function film() {
    document.getElementById("szoveg3").innerHTML = "A filmek történetet mesélnek el képekkel és hangokkal.";
}

like=0;
function tetszik() {
    like++;

    document.getElementById("szoveg4").innerHTML = "Tetszések száma: " + like;
}

function kuldes() {
    nev=document.getElementById("inputmezo").value
    document.getElementById("szoveg5").innerHTML = "Köszönjük, " + nev + "! Az üzenetedet sikeresen elküldtük.";
}

function darkMode() {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")) {
        document.getElementById("temagomb").innerHTML = "Világos mód";
    } else {
        document.getElementById("temagomb").innerHTML = "Sötét mód";
    }
}

function rejtettKartyak() {
    document.getElementById("rejtettkartya").style.display = "flex";
}

function gyorsasag() {
    document.getElementById("rejtettszoveg").innerHTML = "A gyorsaság fontos, mert a felhasználók nem szeretnek várni.";
}

function kreativitas() {
    document.getElementById("rejtettszoveg").innerHTML = "A kreativitás segít abban, hogy az oldal egyedi legyen.";
}

function tanulas() {
    document.getElementById("rejtettszoveg").innerHTML = "A tanulás során egyre jobb weboldalakat tudsz készíteni.";
}