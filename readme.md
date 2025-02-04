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
