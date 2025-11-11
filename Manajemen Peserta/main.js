
// //Membuat function default parameter LULUS / TIDAK LULUS

// const displayPeserta = (name = "unknown", score = 0, status = score > 80 ? "LULUS" : "BELUM LULUS") =>
// {
//     return `Nama: ${name}, Score: ${score}, Status: ${status}`;
// }

import { rawPeserta } from "./data/peserta.js";
import {
    displayPeserta,
    createPesertaMap,
    getPesertaByClass,
    getUniqueEmails,
    getUniquePeserta
} from "./utils/pesertaProcessor.js";
import { Validator } from "./utils/validator.js";

// TASK 1 : Display Peserta with default Params
console.log(displayPeserta("Didi", 80));

//TASK 2 : Display peserta dari map

const pesertaMap = createPesertaMap(rawPeserta);
let erwan = pesertaMap.get("prasetya20erwan20@gmail.com");
console.log(displayPeserta(erwan.name, erwan.score));

//TASK 3 : Display total raw vs total unique
console.log(`Total Raw Data: ${rawPeserta.length}`)
console.log(`Total Unique Peserta: ${getUniqueEmails(rawPeserta).length}`);

// TASK 4 : Get Peserta berdasarkan nama kelasnya
console.log("Task 4: Get Peserta berdasarkan nama kelasnya");
const jsFund = getPesertaByClass(getUniquePeserta(rawPeserta), "Javascript Fundamentals")
console.log({jsFund});

//Task 5 : Test Validator
const validator = new Validator(85, 100);
let testValidScoreErwan = pesertaMap.get("prasetya20erwan20@gmail.com")
console.log(validator.getValidationDetail(testValidScoreErwan.score));