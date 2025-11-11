const numbers = [87, 24, 122, 63, 3];
console.log(...numbers);

let maximum = Math.max(...numbers)
let minimum = Math.min(...numbers) //Nan if not spread
console.log({minimum, maximum});

const fullName = {
    firstName: "Erwan",
    lastName: "Prasetya"
}

const profile = {
    age:20,
    city:"Jakarta"
}

let identity = {...fullName, ...profile} //menggabungkan dua object
let withStatus = {...fullName, active: true} // menambah properti
let override =  {... fullName, lastName: "Prasetya" } // mengganti
console.log({ identity, withStatus, override});