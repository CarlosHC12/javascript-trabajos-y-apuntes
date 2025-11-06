miString_1="con comillas dobles";
console.log(miString_1);

miString_2='con comillas simpless';
document.writeln(miString_2);
miString_3=`con comillas inversas`;
console.log(`hemos usado $: ${miString_3} ` + "Hola me atrapaste")
document.writeln("Hola \nQue tal estas?")
document.write("Hola \"ASI\" Que tal estas?")

numeroBinario = 0b100110;
numeroOctal = 0o46;

numeroHexadecimal = 0x26;

console.log(`Binario: ${numeroBinario}\nOctal:${numeroOctal}\nHexadecimal: ${numeroHexadecimal}`);

divisionPorCero = 23/0;
otraOperacion = divisionPorCero + 12;
console.log(`Division por cero: ${divisionPorCero}`);
console.log(`Otra operacion: ${otraOperacion}`);

otraOperacion1 = "f" + 12;

console.log(`Otra operacion not a number: ${otraOperacion1}`);
valorVerdadero =true;
valorFalso=false;

console.log(`1 ¿true?: ${Boolean(true)}`);
console.log(`2 ¿false?: ${Boolean(false)}`);
console.log(`3 ¿1?: ${Boolean(true)}`);


console.log(`5 - ¿"texto"?:${Boolean(0)}`);
console.log(`6 - ¿""?:${Boolean("")}`);
console.log(`7 - ¿"infinity"?:${Boolean(Infinity)}`);
console.log(`5 - ¿"NaN"?:${Boolean(NaN)}`);


console.log(`1. Limite supeior de Number: ${Number.MAX_VALUE}`);
console.log(`2. Limite inferior de Number: ${Number.MIN_VALUE}`);
console.log(`3. Limite supeior SEGURO de Number: ${Number.MAX_SAFE_INTEGER}`);
console.log(`4. Limite inferior SEGURO de Number: ${Number.MIN_SAFE_INTEGER}`);

console.log(`5. Limite inferior SEGURO de Number: ${Number.MAX_SAFE_VALUE+100}`);

console.log(`6. Limite inferior SEGURO de Number: ${9007199254740991+100}`);

console.log(`7. Limite inferior SEGURO de Number: ${9007199254740991n+100n}`);

console.log(`tipo de undefined: ${typeof null}`)

console.log(`tipo de NaN: ${typeof NaN}`)

console.log(`tipo de variable no inicializada: ${typeof variable}`)



console.log(`1. true*7=${true*7}`);
console.log(`2. 9 - false=${9-false}`);
console.log(`1. true*7=${12+"5"}`);
console.log(`1. true*7=${"67"+11}`);
console.log(`1. true*7=${12*"5"}`);
console.log(`1. true*7=${"67"*11}`);

console.log(`1. true*7=${12*"texto * 8"}`);

console.log(`1. true*7=${undefined / 8}`);

console.log(`1. true*7=${null * 6}`);

console.log(`1. true*7=${null + 6}`);

console.log(`1. true*7=${Infinity - "texto"}`);

console.log(`1. true*7=${NaN + 4}`);

{
        var mivariable = "Soy visible fuera del bloque";
        let otraVariable="No soy visible fuera del bloque"
}
        console.log(mivariable);

const MI_CONSTANTE= "soy una constante";
let num = 0;

console.error("esto es un mensaje de error");

num ++;

console.warn("Soy un mensaje de aviso");

num ++;

console.info("%cVersion INFO del mensaje numero %d por consola","font-weight:bold; color:blue;",2);

num ++;

console.log(`Mi variable es ${num}`);

let mensaje="¿estas seguro de que quieres eliminar?"
let respuesta =confirm(mensaje);
console.log(`Respuesta del cuadro de dialogo: ${respuesta}.`)

let mensaje1 = "para eliminar escriba ELIMINAR";
let respuesta1 = prompt(mensaje1);

console.log(`eL USUARIO ESCRIBIO:${respuesta1}`);

let mensaje2 ="que iva quiere aplicar";
let respuesta2 = prompt(mensaje2, "21%");
console.log(respuesta2);

const PI=3.14159;
alert(`Recuerda usar esta aproximacion de pi en tus calculos: ${PI}`);

console.log(`1=${true&&true}`);
console.log(`2=${true&&false}`);
console.log(`3=${false&&true}`);
console.log(`4=${false&&(3 == 4)}`);
console.log(`5=${'gato'&&'perro'}`);
console.log(`6=${false&&'gato'}`);
console.log(`7=${'gato'&&false}`);
console.log(`8=${true||true}`);

console.log(`9=${false||true}`);
console.log(`10=${true||false}`);
console.log(`11=${false||true}`);
console.log(`12=${false||(3 == 4)}`);
console.log(`13=${'gato'||'perro'}`);
console.log(`14=${false||'gato'}`);
console.log(`15=${'gato'||false}`);


console.log(`9=${!true}`);

console.log(`9=${!false}`);
console.log(`9=${!'gato'}`);


console.log("Menu abierto");
let letra_pulsada = prompt(mensaje2, "21%");
switch (letra_pulsada){
        case`a`:
                console.log("abrir archivo");
                break;
        case 'c':
                console.log("Copiar");
                break;
        case'p':
                console.log("pegar");
                break;
        default:
                console.log("Opcion incorrecta");

}
        console.log ("menu cesrrado")


let array1=[2];
let array2=[1,3];
let array3=["luisa"];












