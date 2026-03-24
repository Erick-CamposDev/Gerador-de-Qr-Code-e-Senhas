import prompt from "prompt";
import { linkPrompt, qrPrompt } from "../prompt/prompt-qr.js";
import qrCode from "qrcode-terminal";

export function askForLink() {
  prompt.start();
  prompt.get(linkPrompt, (err, result) => {
    if (result) {
      generateQr(result.link);
    } else {
      console.log(err);
      return;
    }
  });
}

export function generateQr(link) {
  prompt.start();
  prompt.get(qrPrompt, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }

    if (result.select === "1") {
    }

    if (result.select === "2") {
      qrCode.generate(`${link}`, { small: true });
    }
  });
}
