import prompt from "prompt";
import { linkPrompt, qrPrompt } from "../prompt/prompt-qr.js";
import qrCode from "qrcode-terminal";
import { handleError } from "../utils/handles.js";
import chalk from "chalk";

export function askForLink() {
  prompt.start();
  prompt.get(linkPrompt, (err, result) => {
    if (result) {
      generateQr(result.link);
    } else {
      handleError(err);
    }
  });
}

export function generateQr(link) {
  prompt.start();
  prompt.get(qrPrompt, (err, result) => {
    handleError(err);

    if (result.select === "1") {
      qrCode.generate(`${link}`, { small: false }, (qrcode) => {
        console.log(chalk.greenBright("CÓDIGO QR GERADO COM SUCESSO!"));
        console.log(qrcode);
      });
    }

    if (result.select === "2") {
      console.log(chalk.greenBright("CÓDIGO QR GERADO COM SUCESSO!"));
      qrCode.generate(`${link}`, { small: true });
    }
  });
}
