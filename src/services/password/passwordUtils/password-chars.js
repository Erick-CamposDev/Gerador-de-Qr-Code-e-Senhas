export function getPasswordChars() {
  const formedPassword = [];

  if (process.env.UPPERCASE_LETTERS === "true") {
    formedPassword.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }

  if (process.env.LOWERCASE_LETTERS === "true") {
    formedPassword.push(..."abcdefghijklmnopqrstuvwxyz");
  }

  if (process.env.NUMBERS === "true") {
    formedPassword.push(..."0123456789");
  }

  if (process.env.SYMBOLS === "true") {
    formedPassword.push(..."!@#$%¨&*_+?_");
  }

  return formedPassword;
}
