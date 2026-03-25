import chalk from "chalk";
import createPassword from "../password/password-generate.js";

export default function confirmPassword() {
  console.log(chalk.greenBright("SENHA GERADA:"));
  const password = createPassword();
  console.log(chalk.bold(password));
}
