function generatePassword( includeUppercase, includeLowercase, includeNumber, includeSymbol , length) {

    // Added the missing w, x, y
    const lowercasechar = "abcdefghijklmnopqrstuvwxyz";
    const Uppercasechar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const symbol = "!@#$%&* ";
    const Number = "0123456789"; 

    let allowedchar = "";
    let passwords  = "";
 

    // Fixed the variable name typos here
    allowedchar += includeLowercase ? lowercasechar : "";
    allowedchar += includeUppercase ? Uppercasechar : ""; 
    allowedchar += includeNumber ? Number : "";
    allowedchar += includeSymbol ? symbol : ""; 

    console.log("Allowed characters: ", allowedchar);

    if(length <=0 ){
        return `(password lenth must be atleast 1 )`;
    }
    if(allowedchar.length === 0 ){
        return `(At least 1 set of character needs to be selected  )`;
    }
    
    for(let i = 0 ; i < passwordLength ; i++){
        const randomIndex =  Math.floor(Math.random() * allowedchar.length);
        passwords+= allowedchar[randomIndex];
    }
    return passwords;
}

const passwordLength = 12; // Fixed spelling
const includeLowercase = true ; // Turned these to true so you can see 'allowedchar' populate
const includeUppercase = true    ; 
const includeNumber = true  ;
const includeSymbol = true ; // Fixed spelling to match

// Passed in the exact names defined above
const passwords = generatePassword (passwordLength, includeUppercase, includeLowercase, includeNumber, includeSymbol );

// Fixed variable name to match the 'passwords' variable above
console.log(`Generated Password: ${passwords}`);