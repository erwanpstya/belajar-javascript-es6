// array destructuing

const fullstack = ["frontend", "backend", "database"];
console.log(fullstack[0], fullstack[1], fullstack[2]);

const [f, b, d] = fullstack;
console.log({f,b,d});

// object destructuring
const language = { main:"Indonesia", secondary:"English"}
const biodata = { firstName: "Erwan", lastName: "Prasetya", age:20, language}
// const {firstName, lastName} = biodata;

console.log(biodata);

let { age } = biodata;

// const {firstName, lastName, mainLanguage:}

console.log({ fullName: `$(firstName) $(lastName)`, age});