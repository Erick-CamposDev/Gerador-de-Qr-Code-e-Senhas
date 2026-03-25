import { getPasswordChars } from "./passwordUtils/password-chars.js";

export default function createPassword() {
  let chars = getPasswordChars();
  let password = "";
  const length = Number(process.env.PASSWORD_LENGTH);

  if (process.env.PASSWORD_LENGTH === "0") {
    throw new Error("Nenhum caractere disponível!");
  }

  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  return password;
}
