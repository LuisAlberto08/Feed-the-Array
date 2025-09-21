
let items = [];

// Node CLI: only available when running under Node
function runCLI() {
  // detect Node's require safely
  if (typeof require === "undefined") {
    console.warn("runCLI: require() not available in this environment");
    return;
  }

  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  function ask() {
    rl.question("Enter an item to add to the list (or type 'exit' to finish): ", function (input) {
      if (input.toLowerCase() === "exit") {
        console.log("Items you entered:", items);
        rl.close();
        return;
      }
      items.push(input);
      ask(); // Ask again
    });
  }
  ask();
}

// Browser flow: prompt only after user initiates via button click
function runBrowser() {
  if (typeof window === "undefined" || typeof prompt === "undefined") {
    console.warn("runBrowser: prompt() not available in this environment");
    return;
  }

  while (true) {
    let input = prompt("Enter an item to add to the list (or type 'exit' to finish):");
    if (input === null || input.toLowerCase() === "exit") {
      break;
    }
    items.push(input);
  }
  const out = document.getElementById("output");
  if (out) out.textContent = "Items: " + items.join(", ");
}

// Attach to button when running in browser
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("start-button");
    if (btn) btn.addEventListener("click", runBrowser);
  });
}
 
if (typeof window === "undefined") {
  runCLI();
}