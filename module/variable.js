/**
 * Variable
 * var
 * let
 * const
 */
const PHI = 3.14
// PHI = 3; //error, const tidak boleh reassign
const peserta = 
[
    "erwan",
    "Didi",
    "G"
]
console.log(peserta)
peserta[0]= "zaim"
peserta.push("Yoga")
console.log(peserta)

const pesertaObject = { firstName: "Erwan", lastName:"Prasetya", job:"Fullstuck"}
pesertaObject.job = "peternak ayam"
pesertaObject.hobi = "berkebun"
console.log(pesertaObject);

var x = 10;
var x = 2;

{
    let x = 2;
    // let x = 8; //let tidak allow redeclare
    x=8;
    let phi = PHI;
    console.log({x:x, phi: phi});

}
console.log({x:x, phi: PHI});
