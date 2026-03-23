# Titanic Explorer: NextGen Data Dashboard

This project is a state-of-the-art interactive data application that analyzes the RMS Titanic dataset using a Python data engine and a React/Vite dashboard.

## 🚀 How to Run the Project

Follow these steps exactly to get the dashboard running on your computer:

### 1. Install Node Dependencies
Open your terminal in this folder and run:
`npm install`

### 2. Install Python Dependencies
Ensure you have Python 3 installed, then run:
`pip install -r requirements.txt`

### 3. Generate the Latest Data (Optional)
This step refreshes the `summary.json` file used by the dashboard:
`python titanic_analysis.py`

### 4. Start the Dashboard
Launch the interactive React application:
`npm run dev`

---

## 🛠 Project Structure
- `src/App.jsx`: The core React logic (using Recharts and Framer Motion).
- `titanic_analysis.py`: The Python data science engine.
- `public/summary.json`: The bridge between Python and React.
- `requirements.txt`: Python library list.
- `package.json`: Node.js library list.

## 📈 Deployment
This project is configured for **Render** (Static Site). 
Refer to `DEPLOY_RENDER.md` for specific hosting instructions.
