// Embervale - open world browser game entry point.
// The full game (five regions, day/night weather, NPC quest chains,
// saves and a three-phase boss) lives in index.html and runs in the browser.
export function main(): void {
  if (typeof document !== "undefined" && !window.location.pathname.endsWith("index.html")) {
    const frame = document.createElement("iframe");
    frame.src = "./index.html";
    frame.title = "Embervale";
    frame.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0";
    document.body.appendChild(frame);
  }
}
main();
