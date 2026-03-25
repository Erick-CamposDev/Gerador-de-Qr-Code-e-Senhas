import { getPasswordChars } from "./passwordUtils/password-chars.js";

export default function createPassword() {
  let chars = getPasswordChars();
  let password = "";
  const length = Number(process.env.PASSWORD_LENGTH);

  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  return password;
}
