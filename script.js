let pontos = 0
    function ganhar(){
        pontos = pontos + 10
        document.getElementById("pontos").innerHTML = pontos
}

function perder(){
    pontos = pontos - 5
    document.getElementById("pontos").innerHTML = pontos
}