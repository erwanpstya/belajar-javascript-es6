// Map

const peserta = new Map ([
[101, {firstName: "Erwan", lastName: "Fullstack"}],
[102, {firstName: "Didi", lastName: "Fullstack"}],
[103, {firstName: "Yoga", lastName: "Fullstack"}]
]);
//mengambil by id
console.log(peserta.get(101));
console.log(peserta.has(105));
console.log(peserta.size);

// Set
const languages = new Set();
languages.add("PHP")
languages.add("Javascript")
languages.add("PHP")
console.log(languages.size);

// Loop
const fullNames = [];
for (const p of peserta) {
    fullNames.push(`${p.firstName}`)
    console.log((p))
}
