let matriz = [[1,2,3],[4,5,6],[7,8,9]];
console.log("Primera matriz");
for (let i=0; i<matriz.length;i++){
    for(let j=0; j<matriz[i].length;j++){
        console.log(matriz[i,j]);       
}
    if (j = matriz.length){
        break;}
}

let matrizfinal = [[1,2,3],[4,5,6],[7,8,9]];

console.log("matriz alterada:")

for (let y=0; y<matrizfinal.length;y++){
    for(let x=0; x<matrizfinal[y].length;x++){
            matrizfinal[y][x]=matriz[x][y];           
}
    
}


// for (let i=0; i<matrizfinal.length;i++){
//     for(let j=0; j<matrizfinal[i].length;j++){
//         console.log(matrizfinal[i,j]);       
// }
//     if (j = matrizfinal.length){
//         break;}
// }


 









