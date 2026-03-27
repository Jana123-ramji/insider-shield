const crypto = require('crypto');
const fs = require('fs');

const ALGORITHM = 'aes-256-cbc';
const SECRET_KEY = crypto.randomBytes(32); // In production, store this in env
const IV = crypto.randomBytes(16);

const encryptText = (text) => {
    let cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(SECRET_KEY), IV);
    let encrypted = cipher.update(text);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    return { iv: IV.toString('hex'), encryptedData: encrypted.toString('hex') };
};

const decryptText = (encryptedData, ivText) => {
    let iv = Buffer.from(ivText, 'hex');
    let encryptedText = Buffer.from(encryptedData, 'hex');
    let decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(SECRET_KEY), iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
};

const encryptFile = (filePath, destPath) => {
    try {
        const fileBuffer = fs.readFileSync(filePath);
        let cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(SECRET_KEY), IV);
        let encrypted = cipher.update(fileBuffer);
        encrypted = Buffer.concat([encrypted, cipher.final()]);
        
        // Prepend IV for decryption later
        const finalBuffer = Buffer.concat([IV, encrypted]);
        fs.writeFileSync(destPath, finalBuffer);
        return true;
    } catch (error) {
        console.error("Encryption error:", error);
        return false;
    }
};

module.exports = {
    encryptText,
    decryptText,
    encryptFile
};
