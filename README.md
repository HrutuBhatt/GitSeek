# GitSeek (ghx) 🔍

A powerful, AI-enhanced CLI tool for exploring GitHub. Find repositories, analyze projects with AI, compare libraries, and more—all without leaving your terminal.

## 🚀 Features

- **AI-Powered Explanations**: Uses Gemini AI to summarize complex READMEs.
- **Interactive Mode**: Browse search results and explore them with a single click.
- **Repo Battle**: Side-by-side comparison of two repositories.
- **Trending**: See what's hot on GitHub based on recent star growth.
- **Issue Finder**: Find "good first issues" or bugs in any project or language.
- **User Insights**: Quick view of any GitHub user's stats and top repos.

## 🛠️ Installation

1. **Clone and Install**:
   ```bash
   git clone <your-repo-url>
   cd ghx
   npm install
   ```

2. **Global Access**:
   To use the `ghx` command from anywhere, link it to your system:
   ```bash
   sudo npm link
   ```

3. **Configure Environment**:
   Create a `.env` file in the root directory:
   ```env
   GITHUB_TOKEN=your_github_personal_access_token
   GEMINI_API_KEY=your_google_ai_studio_key
   ```
   *Note: [Get a Gemini API Key here](https://aistudio.google.com/app/apikey).*

## 📖 Usage Guide

### 1. Interactive Search (Recommended)
Search for a topic and enter a menu to explore results.
```bash
ghx search "react" --language typescript -i
```

### 2. Explain a Project (AI)
Get an expert summary of any repository.
```bash
ghx explain facebook/react
```

### 3. Repo Battle ⚔️
Compare two repositories side-by-side.
```bash
ghx battle vercel/next.js remix-run/remix
```

### 4. Trending Repos
See what's trending this week.
```bash
ghx trending --language python --days 7
```

### 5. Find Issues
Find contribution opportunities.
```bash
ghx issues --repo microsoft/vscode --label "good first issue"
```

### 6. User Profiles
Check stats for any GitHub user.
```bash
ghx user HrutuBhatt
```

## 🏗️ Project Structure

- `src/index.js`: Entry point and command registration.
- `src/commands/`: Individual command logic.
- `src/services/`: API communication (GitHub & Gemini).
- `src/utils/`: Formatting and UI utilities.
- `src/index.js`: Main CLI setup.

---
Built for learning and fun! 🚀
