function cortar(){
    var frase;
    var letras;
    var caracter;
    var resultado;

    frase = prompt("Ingrese la siguiente frase ");
    caracter = prompt("Ingrese el caracter a buscar");

    letras = frase.split("");
     
    for( i in letras){
        if(letras [i] == caracter){
            break;
        }
        else{
            resultado += letras[i];
        }

    }
    alert("EL resutado es:"+resultado);
}

function continuar(){
    var frase;
    var letras;
    var caracter;
    var resultado;

    frase = prompt("Ingrese la siguiente frase ");
    caracter = prompt("Ingrese el caracter a buscar");

    letras = frase.split("");
     
    for( i in letras){
        if(letras [i] == caracter){
            continuar;
        }
        else{
            resultado += letras[i];
        }

    }
    alert(" El resultado es: "+resultado);
}