// tradisional looping

const peserta = 
[
    
{firstName: "Erwan", lastName: "Fullstack"},
{firstName: "Didi", lastName: "Fullstack"},
{firstName: "Yoga", lastName: "Fullstack"}
]

const fullName = [];
for (const p of peserta) {
    fullName.push(`${p.firstName} ${p.lastName}`)
    
}
console.log(fullName);

//tradisional;
for (let index = 0; index < peserta.length; index++) {
    fullName.push(`${peserta[index].firstName} ${peserta[index].lastName}` )

}

//tambahan
// console.log(fullName);
