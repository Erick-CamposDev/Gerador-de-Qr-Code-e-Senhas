import prompt from "prompt";
import { mainPrompt as mainP } from "./prompt/prompt-main.js";
import { askForLink } from "./services/qr-generate.js";
import { handleError } from "./utils/handles.js";
import confirmPassword from "./services/password/password-confirmation.js";
import chalk from "chalk";

function main() {
  prompt.start();
  prompt.get(mainP, (err, result) => {
    handleError(err);

    if (result.select === "1") {
      console.log(chalk.bold.green(`Você escolheu 1, PASSWORD!`));
      confirmPassword();
    }

    if (result.select === "2") {
      console.log(chalk.bold.green("Você escolheu 2! QR CODE!"));
      askForLink();
    }
  });
}

main();
