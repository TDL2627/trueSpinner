function injectStyles() {
  if (document.getElementById("true-spinner-style")) return;

  const style = document.createElement("style");
  style.id = "true-spinner-style";
  style.textContent = `
    @keyframes true-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

export function createSpinner(options = {}) {
  const {
    size = 40,
    color = "#3498db",
    thickness = 4,
    container = document.body
  } = options;

  injectStyles();

  const spinner = document.createElement("div");

  spinner.style.width = `${size}px`;
  spinner.style.height = `${size}px`;
  spinner.style.border = `${thickness}px solid #f3f3f3`;
  spinner.style.borderTop = `${thickness}px solid ${color}`;
  spinner.style.borderRadius = "50%";
  spinner.style.animation = "true-spin 1s linear infinite";

  function show() {
    container.appendChild(spinner);
  }

  function hide() {
    if (spinner.parentNode) {
      spinner.parentNode.removeChild(spinner);
    }
  }

  return { show, hide };
}
