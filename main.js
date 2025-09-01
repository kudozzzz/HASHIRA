const fs = require('fs');


function parseBigInt(str, base) {
    const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
    let result = 0n;
    const bigBase = BigInt(base);

    // Process the string from left to right, building the BigInt value.
    for (const char of str.toLowerCase()) {
        const digitValue = BigInt(digits.indexOf(char));
        if (digitValue < 0n || digitValue >= bigBase) {
            throw new Error(`Invalid character '${char}' for base ${base}`);
        }
        result = result * bigBase + digitValue;
    }
    return result;
}


function findPolynomialCoefficients(roots) {

    let coefficients = [1n];
    for (const root of roots) {
        const degree = coefficients.length - 1;
        const newCoefficients = new Array(degree + 2).fill(0n);

        for (let i = 0; i < coefficients.length; i++) {
            newCoefficients[i] += coefficients[i];
        }

        
        for (let i = 0; i < coefficients.length; i++) {
            newCoefficients[i + 1] -= root * coefficients[i];
        }
        
        coefficients = newCoefficients;
    }
    

    return coefficients.reverse();
}



function main() {
    const args = process.argv.slice(2);
    if (args.length !== 1) {
        console.error("Usage: node solve_polynomial.js <path_to_json_file>");
        console.error("Example: node solve_polynomial.js testcase2.json");
        return;
    }

    const filePath = args[0];
    let data;

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        data = JSON.parse(fileContent);
    } catch (error) {
        console.error(`Error reading or parsing the file ${filePath}:`, error);
        return;
    }

    const { n, k } = data.keys;
    const degree = k - 1;

    console.log(`Processing test case from: ${filePath}`);
    console.log(`Total roots provided (n): ${n}`);
    console.log(`Roots required (k): ${k}`);
    console.log(`Polynomial Degree (m = k - 1): ${degree}\n`);

    const roots = [];
    for (let i = 1; i <= degree; i++) {
        const rootData = data[i.toString()];
        if (!rootData) {
            console.error(`Error: Root data for index ${i} is missing.`);
            return;
        }
        const rootValue = parseBigInt(rootData.value, parseInt(rootData.base, 10));
        roots.push(rootValue);
    }

    const coefficients = findPolynomialCoefficients(roots);

    console.log("-----------------------------------------");
    console.log("Calculated Polynomial Coefficients:");
    console.log("-----------------------------------------");
    for (let i = 0; i < coefficients.length; i++) {
        const power = coefficients.length - 1 - i;
        console.log(`c_${power} (Coefficient of x^${power}):`);
        console.log(`${coefficients[i].toString()}\n`);
    }
}

main();
