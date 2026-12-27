import { getMode, Mode, setMode } from "./settings";

const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="mode"]'));
const saved = document.getElementById("saved")!;

getMode().then((mode) => {
  for (let input of inputs) {
    input.checked = input.value === mode;
  }
});

for (let input of inputs) {
  input.addEventListener("change", () => {
    if (!input.checked) {
      return;
    }
    setMode(input.value as Mode).then(() => {
      saved.textContent = "Saved";
      setTimeout(() => { saved.textContent = ""; }, 1500);
    });
  });
}
