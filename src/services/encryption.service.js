import crypto from "crypto"

export const generateKeyPair = () => {
  return crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: "spki",
      format: "pem",
    },
    privateKeyEncoding: {
      type: "pkcs8",
      format: "pem",
    },
  })
}

export const encryptMessage = (message, publicKey) => {
  return crypto.publicEncrypt(publicKey, Buffer.from(message)).toString("base64")
}

export const decryptMessage = (encrypted, privateKey) => {
  return crypto.privateDecrypt(privateKey, Buffer.from(encrypted, "base64")).toString()
}