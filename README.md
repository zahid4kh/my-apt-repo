# My APT Repository

A personal APT repository hosting QODE, a native code editor built with C++ and Qt 6.

## ⚡ Quick Installation

### Prerequisites

- Ubuntu/Debian-based Linux distribution
- sudo privileges

### Installation Steps

#### 1. Add the repository GPG key

```bash
wget -qO- https://zahid4kh.github.io/my-apt-repo/KEY.gpg | sudo gpg --dearmor -o /usr/share/keyrings/zahid-archive-keyring.gpg
```

#### 2. Add the repository to your sources list

```bash
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/zahid-archive-keyring.gpg] https://zahid4kh.github.io/my-apt-repo stable main" | sudo tee /etc/apt/sources.list.d/zahid-apps.list
```

#### 3. Update package list and install QODE

```bash
sudo apt update
sudo apt install qode
```

### Launching QODE

After installation, you can:

- Launch QODE from the Applications menu
- Run it from the terminal: `qode`

## 🌐 Browse Applications

Visit the **[Repository Website](https://zahid4kh.github.io/my-apt-repo)** to:

- Browse detailed information about QODE
- View features and usage instructions
- Get installation instructions

## 📦 Manual Installation

You can also download the `.deb` directly from the [repository pool](https://zahid4kh.github.io/my-apt-repo/pool/main/q/qode/) and install it manually:

```bash
sudo dpkg -i qode_*.deb
sudo apt install -f
```

## 🗑️ Uninstalling

### Remove QODE

```bash
sudo apt remove qode
```

### Remove the entire repository

```bash
sudo rm /etc/apt/sources.list.d/zahid-apps.list
sudo rm /usr/share/keyrings/zahid-archive-keyring.gpg
sudo apt update
```

## 🔧 Repository Information

- **Repository URL**: https://zahid4kh.github.io/my-apt-repo
- **Distribution**: stable
- **Component**: main
- **Architecture**: amd64
- **GPG Key ID**: F6C1BB08C8138D234A54D3D30940F1449316DE37

## Application-Specific Requirements

- **QODE**: Qt 6 libraries (installed automatically as dependencies). Optional: Node.js for the web language servers and dev server, `git` for Source Control, `clangd` for C/C++ language support. `sudo apt remove qode` also deletes QODE's per-user data (set `QODE_KEEP_USER_DATA=1` to keep it)

## 📋 Application Overview

### 💻 QODE

**Lightweight native code editor (C++ / Qt 6)**

- Project explorer, tabbed and split editor, integrated terminal, Git integration
- Language servers for C/C++, Kotlin, HTML, CSS, JavaScript, TypeScript and JSON
- Web development: dev server with start/stop and port display (npm, pnpm, yarn, bun), nested project detection and a built-in `.env` editor
- Markdown and SVG live preview, dark/light themes

## 📞 Support & Contact

- **Repository Website**: https://zahid4kh.github.io/my-apt-repo
- **GitHub**: [@zahid4kh](https://github.com/zahid4kh)

### Report Issues

Please report issues on the QODE GitHub repository:

- [QODE Issues](https://github.com/zahid4kh/QODE/issues)

## 📜 License

QODE maintains its own license. Check the application documentation for specific license information.

---

**Built with ❤️ by Zahid Khalilov**
