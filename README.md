# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ["./tsconfig.node.json", "./tsconfig.app.json"],
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from "eslint-plugin-react";

export default tseslint.config({
  // Set the react version
  settings: { react: { version: "18.3" } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs["jsx-runtime"].rules,
  },
});
```

---

# Project Setup Guide

## 📦 Python Environment Setup

1. **Create a Virtual Environment:**

   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install Python Dependencies:**

   ```bash
   pip install torch==2.0.0 torchvision==0.15.1 ultralytics
   pip install -r AI/requirements.txt
   ```

3. **Install System Libraries:**
   ```bash
   sudo apt-get update && sudo apt-get install -y libgl1 libglib2.0-0 libsm6 libxrender1 libxext6
   ```

---

## ⚙️ Node.js & npm Setup

1. **Install Node.js (v22.9.0) and npm (v11.1.0):**

   ```bash
   # Add your preferred method for installing Node.js and npm
   # Example using nvm:
   nvm install 22.9.0
   nvm use 22.9.0
   npm install -g npm@11.1.0
   ```

2. **Install Project Dependencies:**
   ```bash
   npm install
   ```

---

## 🚀 Running the Application

Open **two terminal windows** and navigate to the project’s root directory:

1. **Run the Frontend:**

   ```bash
   npm run dev
   ```

2. **Run the Backend Server with Debugging:**
   ```bash
   node --inspect simple-python-server/server.js
   ```

---

## ❗ Troubleshooting

- **Dependency Issues?**

  - Ensure you're using the correct versions of Node.js and npm.
  - Reinstall node modules:
    ```bash
    rm -rf node_modules package-lock.json
    npm install
    ```

- **Virtual Environment Issues?**

  - Deactivate and reactivate:
    ```bash
    deactivate
    source venv/bin/activate
    ```

- **Missing Libraries?**
  - Re-run the system libraries installation command.

---

## 📝 Notes

- Always activate the Python virtual environment before running Python scripts.
- Ensure both the frontend and backend are running simultaneously for full functionality.
- Use `--inspect` for debugging the Node.js server if needed.

## useful commands

to add the missing translations:

```bash
  npx i18next -c i18next-parser.config.cjs
```

## Docker Setup

To build and dockerize the app, follow these steps:

1. **Ensure You Have `requests` Version 2.31.0**

   The app requires `requests` version 2.31.0. If you have a different version, follow these steps to uninstall and reinstall it:

   - **Uninstall the current version of `requests`:**

     ```bash
     pip uninstall requests
     ```

   - **Install `requests` version 2.31.0:**

     ```bash
     pip install requests==2.31.0
     ```

2. **Build the Docker Image**

   Once `requests` is set up, build the Docker image using `docker-compose`:

   ```bash
   docker-compose build
   ```

3. **Run the Docker Container**

After building the image, you can run the container with one of the following commands:

- **To run it in the foreground:**

```bash
docker-compose up
```

- **To run it in the background (detached mode):**

```bash
docker-compose up -d
```
