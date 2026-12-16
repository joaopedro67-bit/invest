const encoder = new TextEncoder();
const encode = (bytes: Uint8Array) => {
  let result = "";
  for (let i = 0; i < bytes.length; i += 8192)
    result += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(result);
};
const decode = (value: string) =>
  Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
async function derive(password: string, salt: Uint8Array<ArrayBuffer>) {
  if (password.length < 12 || password.length > 128)
    throw Error("Use uma senha de 12 a 128 caracteres.");
  const source = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600_000, hash: "SHA-256" },
    source,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
export async function encryptBackup(text: string, password: string) {
  if (encoder.encode(text).length > 3_700_000)
    throw Error("O backup é grande demais para criptografar.");
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    await derive(password, salt),
    encoder.encode(text),
  );
  return {
    schema: 2,
    salt: encode(salt),
    iv: encode(iv),
    ciphertext: encode(new Uint8Array(ciphertext)),
  };
}
export async function decryptBackup(
  data: { salt: string; iv: string; ciphertext: string },
  password: string,
) {
  if (
    typeof data.salt !== "string" ||
    data.salt.length !== 24 ||
    typeof data.iv !== "string" ||
    data.iv.length !== 16 ||
    typeof data.ciphertext !== "string" ||
    data.ciphertext.length > 5_000_000
  )
    throw Error("Formato de backup inválido.");
  const salt = decode(data.salt),
    iv = decode(data.iv);
  if (salt.length !== 16 || iv.length !== 12)
    throw Error("Formato de backup inválido.");
  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    await derive(password, salt),
    decode(data.ciphertext),
  );
  return new TextDecoder().decode(decrypted);
}
