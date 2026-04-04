

function hexToAscii(hex) {
    var ascii = '';
    for (var i = 0; i < hex.length; i += 2) {
        ascii += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return ascii;
}

function asciiToHex(ascii) {
    var hex = '';
    for (var i = 0; i < ascii.length; i++) {
        hex += ascii.charCodeAt(i).toString(16).padStart(2, '0');
    }
    return hex;
}

async function readFileToArray(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const content = reader.result;
            const lines = content.split('\n');
            resolve(lines);
        };
        reader.onerror = reject;
        reader.readAsText(file);
    });
}

function findDataInArray(data) {
    let foundDataArray = [];
    for (let i = 0; i < fileArray.length; i++) {
        if (fileArray[i].includes(data)) {
            foundDataArray.push(fileArray[i]); // Add the matching line to the foundDataArray
        }
    }
    return foundDataArray; // Return the array of matching lines
}

function countOccurencesInString(string, searchString) {
    let count = 0;
    let pos = string.indexOf(searchString);
    while (pos !== -1) {
        count++;
        pos = string.indexOf(searchString, pos + searchString.length);
    }
    return count;
}

function isMultipleOf(number, divisor) { // Check if the number is a multiple of the divisor
    // console.log(number % divisor);
    return number % divisor === 0;
}

function findIPv4Addresses(string) {
    const ipv4Regex = /(\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b)/g;
    const matches = string.match(ipv4Regex);
    return matches || [];
}

function findIPv6Addresses(string) {
    const ipv6Regex = /((?:[a-fA-F0-9]{1,4}:){7}[a-fA-F0-9]{1,4}|(?:[a-fA-F0-9]{1,4}:){1,7}:|(?:[a-fA-F0-9]{1,4}:){1,6}:[a-fA-F0-9]{1,4}|(?:[a-fA-F0-9]{1,4}:){1,5}(?::[a-fA-F0-9]{1,4}){1,2}|(?:[a-fA-F0-9]{1,4}:){1,4}(?::[a-fA-F0-9]{1,4}){1,3}|(?:[a-fA-F0-9]{1,4}:){1,3}(?::[a-fA-F0-9]{1, 4}){1,4}|(?:[a-fA-F0-9]{1,4}:){1,2}(?::[a-fA-F0-9]{1,4}){1,5}|[a-fA-F0-9]{1,4}:(?:(?::[a-fA-F0-9]{1,4}){1,6})|:(?:(?::[a-fA-F0-9]{1,4}){1,7}|:))(?:(?:%[0-9a-zA-Z]+)?\b)/g;
    const matches = string.match(ipv6Regex);
    return matches || [];
}

export { hexToAscii, asciiToHex, readFileToArray, findDataInArray, countOccurencesInString, isMultipleOf, findIPv4Addresses, findIPv6Addresses };