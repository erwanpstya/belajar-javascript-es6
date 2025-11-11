// Cara tradisional Javascript
function greeting(name) {
    return "Halo " + name;
}
console.log(greeting("Prasetya"));

// Modern Arrow Function
const greetingArrow = (name) => `Halo, ${name}`;
console.log(greetingArrow("Prasetya"));

const peserta = {
    firstName: "Erwan",
    lastName: "Prasetya"
};

// Arrow function untuk menambahkan fullName
const getFullName = (peserta) => {
    peserta.fullName = `${peserta.firstName} ${peserta.lastName}`;
    return peserta.fullName;
};

console.log(getFullName(peserta));
