const appDetails = {
  qode: {
    title: "QODE - Lightweight Code Editor",
    description:
      "A native C++/Qt 6 code editor for Linux with a project explorer, syntax highlighting, an integrated terminal, Git integration and language server support. No Electron.",
    features: [
      "Project explorer, tabbed editor with split views, minimap, code folding and breadcrumbs",
      "Integrated terminal (Ctrl+J) with split panes and multiple tabs",
      "Git integration - status, staging, commits, history, diff viewer and blame",
      "Language servers (LSP) - diagnostics, hover, go to definition and completion for C/C++, Kotlin, HTML, CSS, JavaScript, TypeScript and JSON",
      "Web development - dev server with start/stop/restart and port display for npm, pnpm, yarn and bun projects",
      "Built-in .env editor and detection of web projects in nested folders",
      "Find in files with replace, command palette, quick open and bookmarks",
      "Markdown and SVG live preview, image and video viewer",
      "Dark and light themes",
    ],
    install: "sudo apt install qode",
    github: "https://github.com/zahid4kh/QODE",
    note: "Language servers are optional and not bundled. The web servers can be installed from the LSP menu and need Node.js.",
  },
};

function showPage(pageType) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  if (pageType === "home") {
    document.getElementById("home-page").classList.add("active");
    document.getElementById("home-btn").classList.add("active");
  } else if (pageType === "apps") {
    document.getElementById("apps-page").classList.add("active");
    document.getElementById("apps-btn").classList.add("active");
  }
}

function showAppDetails(appName) {
  const app = appDetails[appName];
  const detailsPage = document.getElementById(`${appName}-details`);

  const featuresHTML = app.features
    .map((feature) => `<li>${feature}</li>`)
    .join("");

  let additionalInfo = "";
  if (app.languages) {
    additionalInfo = `<p><strong>Supported Languages:</strong> ${app.languages}</p>`;
  } else if (app.formats) {
    additionalInfo = `<p><strong>Supported Formats:</strong> ${app.formats}</p>`;
  } else if (app.requirements) {
    additionalInfo = `<div class="warning"><strong>Requirements:</strong> ${app.requirements}</div>`;
  }

  if (app.note) {
    additionalInfo += `<div class="warning"><strong>Note:</strong> ${app.note}</div>`;
  }

  detailsPage.innerHTML = `
        <div class="app-header">
            <button onclick="showPage('apps')" class="back-btn">← Back to Applications</button>
            <h2>${app.title}</h2>
        </div>
        
        <p class="app-description">${app.description}</p>
        
        <div class="install-section">
            <h3>📦 Installation</h3>
            <div class="command">${app.install}</div>
        </div>
        
        <h3>✨ Features</h3>
        <ul class="features-list">
            ${featuresHTML}
        </ul>
        
        ${additionalInfo}
        
        <div class="links-section">
            <a href="${app.github}" target="_blank" class="github-link">
                📂 View on GitHub
            </a>
        </div>
    `;

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  detailsPage.classList.add("active");
}

document.addEventListener("DOMContentLoaded", function () {
  showPage("home");
});
