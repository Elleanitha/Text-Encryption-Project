process.env.ENCRYPTION_KEY = "12345678901234567890123456789012";

const { encrypt, decrypt } = require('./encryption');

const message = "Hello Slash Mark";

const encrypted = encrypt(message);
console.log("Encrypted Text:");
console.log(encrypted);

const decrypted = decrypt(encrypted);
console.log("\nDecrypted Text:");
console.log(decrypted);