import { readFileToArray, findDataInArray, countOccurencesInString, isMultipleOf, findIPv4Addresses, findIPv6Addresses } from "./functions.js";

const readAsciiToArrayBtn = document.getElementById('readAsciiToArrayBtn');
const fileInput = document.getElementById('fileInput');
const searchStringInput = document.getElementById('searchString');
const searchBtn = document.getElementById('searchInArrayBtn');

const customFunctionBtn = document.getElementById('customFunctionBtn');

searchBtn.addEventListener('click', () => {
    const searchString = searchStringInput.value;
    if (searchString) {
        const foundDataArray = findDataInArray(searchString);
        console.table(foundDataArray);
    } else {
        alert('Please enter a search string.');
    }
});

customFunctionBtn.addEventListener('click', () => {
    // customFunctionCTF174();
    customFunctionfindIPv4Addresses();
});

var fileArray = [];

readAsciiToArrayBtn.addEventListener('click', async () => {
    const file = fileInput.files[0];
    if (file) {
        fileArray = await readFileToArray(file);
        console.log(fileArray);
    } else {
        alert('Please select a file first.');
    }
});

function customFunctionCTF174() {
    console.log("Custom function executed!");
    // Add your custom logic here
    let trueLines = [];
    for (let i = 0; i < fileArray.length; i++) {
        const line = fileArray[i];
        const countZeros = countOccurencesInString(line, "0");
        const countOnes = countOccurencesInString(line, "1");
        // console.log(countZeros);
        if (isMultipleOf(countZeros, 3) || isMultipleOf(countOnes, 2)) {
            trueLines.push(line);
            console.log(i);
            continue;
        }
        // const countOnes = countOccurencesInString(line, "1");
        // if (isMultipleOf(countOnes, 2)) {
        //     trueLines.push(line);
        // }
    }
    console.log(trueLines);
}

function customFunctionfindIPv4Addresses() {
    console.log("Custom function executed!");
    // Add your custom logic here
    let trueLines = [];
    for (let i = 0; i < fileArray.length; i++) {
        const line = fileArray[i];
        const ipv4Addresses = findIPv4Addresses(line);
        if (ipv4Addresses.length > 0) {
            trueLines.push(line);
            console.log(i);
            continue;
        }
    }
    console.log(trueLines);
    let trueLines2 = [];
    for (let i = 0; i < trueLines.length; i++) {
        const line = trueLines[i];
        const ipv6Addresses = findIPv6Addresses(line);
        if (ipv6Addresses.length > 0) {
            trueLines2.push(line);
            console.log(i);
            continue;
        }
    }
    console.log(trueLines2);
}