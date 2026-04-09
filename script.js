let xp = 0;

function ganharXP(){
    xp += 10;
    document.getElementById("pontos").innerText = "XP: " + xp;
}

function perderXP(){
    xp -= 5;
    document.getElementById("pontos").innerText = "XP: " + xp;
}
