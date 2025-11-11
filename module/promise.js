const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// const fetchTest = ()

// delay(500). then(() => console.log("Sudah setengah detik"));


// const fetch = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => resolve("Success fetched Data!"), 2000)
//     })
// }

//lakukan fetch

// fetch ().then(data => console.log(data));
delay(500).then(() => console.log("Sudah setengah detik"));

const fetchApi = async () => {
try {

    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    console.log(response);

    if (!response.ok) {
        throw new Error (`Error: ${response.status}`) 
    }
    const data = await response.json()
    console.log(data)
    }
    catch (error) {
        console.error("Error Fetching Data:", error.message)
    }
}

fetchApi();