// displayPeserta.js
export const displayPeserta = (name = "unknown", score = 0, status) => {
    if (!status) status = score > 80 ? "LULUS" : "BELUM LULUS";
    return `Nama: ${name}, Score: ${score}, Status: ${status}`;
};

//Destructuring untuk ambil Data
export const createPesertaMap = (pesertaList = []) => {
    const pesertaMap = new Map();

    for (const  { id, name, email, class: className, score } of pesertaList)
        {
            pesertaMap.set(email, {id, name, email, class:className, score})
        
    }
    return pesertaMap;
}


export const getUniqueEmails = (pesertaList = []) => {

    //Ambil unique email
    //use Set
        const emails = pesertaList.map(p => p.email);
    //return spread unique email
        return[...emails]
}

    // Ambil peserta berdasarkan class
    export const getPesertaByClass = (pesertaList = [], className) =>
    {
        const result = [];

        /**
         * for of
         * bandingkan apakah kelas data sama dengan kelas yang dicari
         * if true: push datanya
         */
        for (const { id, name, email, class : pesertaClass, score } of pesertaList) {
            if (pesertaClass === className) {
                result.push({ id, name, email, class: pesertaClass, score});
            }
        }
        return result;
    }

// Buat Fungsi untuk ambil peserta unique
export const getUniquePeserta = (pesertaList = []) => {
    return[...createPesertaMap(pesertaList).values()]
}

    // const uniqueEmails = [...new Set(emails)];
    // return uniqueEmails;
