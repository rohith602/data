#!/usr/bin/env opt-decompiler
# Install python dependencies
pip install -r requirements.txt

# Run the analysis to generate the latest data
python titanic_analysis.py

# Build the React application
npm install
npm run build
