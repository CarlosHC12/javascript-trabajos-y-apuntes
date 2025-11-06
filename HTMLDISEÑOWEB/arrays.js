let precios = [69.99,12.49,35.20,99.90];
for (let i=0; i<precios.length;i++){
        console.log(`El precio ${i} es ${precios[i]}`);
}

console.log(`-------------------------------------`);

let precios2 = [69.99,,,12.49,,,35.20,,,99.90,2000];
for (let i=0; i<precios2.length;i++){
        console.log(`El precio ${i} es ${precios2[i]}`);
}

console.log(`-------------------------------------`);

let precios3 = [69.99,12.49,35.20,99.90,97];
for (let i in precios3){
        console.log(`El precio ${i} es ${precios3[i]}`);
}

console.log(`-------------------------------------`);

let precios4 = [69.99,12.49,35.20,99.90,97];
for (let precio of precios4){
        console.log(precio);
}


console.log(`-------------------------------------`);


for (let precio of precios2 ){
        console.log(precio);
}

let matriz = [[5,1,2],[6,4,3],[9,3,8],[4,1,7]];

for (let i=0; i<matriz.length;i++)


    for(let j=0; j<matriz[i].length;j++){
        console.log(`Fila ${i} - cColumna ${j}: ${matriz[i][j]}`)
    }


let elementos =["a",7,true,90.54,"Lucia",12];

let eliminados = elementos.splice(3,2);

let original =["a",7,true,90.54,"Lucia",12];
let nuevo =[90,80,70];
let extedido= original.concat(nuevo);

let original2 =["a",7,true,90.54,"Lucia",12];
let completo = original.slice();
let parcial= original.slice(2,4);

let pajar = ["a",7,true,50.54,7,"Marcos"];
let aguja = 7;
let resultado = pajar.indexOf(aguja);
//resultado 1

 
//resultado = pajar,includes(aguja);

//let vector = [8,4,5,7,1];
//vector.short();

const CONJUNTO = new Set();

var conjunto1 = new Set([34,1,"Girasol",25.9]);
var conuunto2 = new Set("cadena");

console.log(conjunto1);
console.log(conuunto2);


var conjunto = new Set(["primero","segundo","tercero","primero"]);
for(let elemento of conjunto){
        console.log(elemento);
}


var conjunto9 = new Set();
conjunto9.add(7);
conjunto9.add(7);
conjunto9.add("samuel").add(69).add("moteros");
//contunto{7,'samuel',69,'moteros'}
console.log(conjunto9);

conjunto.delete(69);


var conjunto10 = new Set().add(1).add(2).add(3).add(9);
if (conjunto10.has(9))
                console.log("encontrado");


var conjunto12 = new Set().add(1).add(1).add(2).add(9);
        const vector2 = [...conjunto12];
        //vector [1,2,9]
let array1 = [10,20,30,40,50];
let array2 = [30,50,60,70,80];
let array3 = [60,70,80,90,100];
var conjunto= new Set([...array1,...array2,...array3]);
//conjunto  {10,20,30,40,50,60,70,80,90,100}


const telefonos = new Map([
[615885225,"elena"],
[663998563,"quiros"],
[615638522,"marta"],
[699343333,"david"]
]);

for (let [telefono,persona] of telefonos)
        console.log(`El telefono de ${persona} es ${telefono}`);

for (let persona of telefonos.values())
        console.log(persona);

const telefonos2 = new Map();
telefonos2.set(615885225,"Elena");
telefonos2.set(615885225,"Elena").set(77777777,"Quirós");
telefonos2.set(656232511,"Marta").set(77777777,"Sara");
telefonos2.set(37+964667,"David");


 if (telefonos.has(666555222))
        console.log("encontrado");
 else   
        console.log("No esta");

 //no esta 






 









