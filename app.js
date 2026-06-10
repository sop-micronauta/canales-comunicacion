document.addEventListener("DOMContentLoaded", () => {
  const jiraButton = document.querySelector('a[href*="atlassian.net"]');
  const whatsappButton = document.querySelector('a[href*="wa.me"]');
  const guardiaButton = document.querySelector('a[href^="tel:"]');

  if (jiraButton) {
    jiraButton.addEventListener("click", () => {
      console.log("Abriendo portal Jira");
    });
  }

  if (whatsappButton) {
    whatsappButton.addEventListener("click", () => {
      console.log("Abriendo WhatsApp Soporte");
    });
  }

  if (guardiaButton) {
    guardiaButton.addEventListener("click", () => {
      console.log("Llamando a Guardia");
    });
  }
});


window.addEventListener("load", () => {
  const splash = document.getElementById("splash-screen");

  setTimeout(() => {
    splash.classList.add("hide");

    setTimeout(() => {
      splash.remove();
    }, 500);

  }, 1500);
});