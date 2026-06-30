# 💎 Employee Attrition Prediction & Insights System

### 🔗 Production Link: [https://employee-attrition-two.vercel.app](https://employee-attrition-two.vercel.app)

An enterprise-grade talent analytics and risk mitigation platform built during the data science internship (Week 2). The system identifies employees at risk of leaving the organization, analyzes the core drivers of turnover, and estimates the financial savings of proactive retention.

---

## 📁 Project Structure

```text
EmployeeAttrition_Antigravity/
├── HR_Attrition.csv          # Fictional IBM employee dataset (1,470 records, 35 columns)
├── analysis.ipynb            # Fully executed Jupyter Notebook with all 7 tasks & widgets
├── summary.pdf               # Luxury 1-page PDF executive brief compiled for HR Director
├── generate_report.py        # ReportLab Python script to compile the PDF report
├── run_analysis.py           # Core modeling and plotting execution script
├── create_notebook.py        # Automated compiler script to structure the notebook
├── charts/                   # High-resolution custom visualizations (PNG)
│   ├── dept_job_role_attrition.png   # Chart 1: Grouped attrition rate by role
│   ├── monthly_income_comparison.png # Chart 2: Income distribution stays vs exits
│   ├── confusion_matrix_heatmap.png  # Chart 3: Best model confusion matrix
│   ├── feature_importance.png        # Chart 4: Top 10 feature coefficients
│   └── roc_curve_comparison.png      # Chart 5: ROC Curve comparing all models
└── dashboard/                # Live Vercel static app source folder
    ├── index.html            # Luxury dashboard interface with interactive tabs
    ├── style.css             # Vanilla CSS custom design system (Slate/Rose/Teal theme)
    ├── app.js                # JS implementation of Logistic Regression and ROI algorithms
    ├── serve.py              # Local port-binding web server runner
    ├── summary.pdf           # Embedded report copy for download
    └── charts/               # Embedded plots copy for dashboard
```

---

## 🎯 Key Findings & Model Performance

We trained and compared three classification models using stratified splits (80/20) and class-weight balancing:

| Model | Precision | Recall | F1-Score | ROC-AUC |
| :--- | :--- | :--- | :--- | :--- |
| **Logistic Regression (Best)** | **0.345** | **0.617** | **0.443** | **0.798** |
| Random Forest | 0.444 | 0.085 | 0.143 | 0.768 |
| Gradient Boosting | 0.426 | 0.426 | 0.426 | 0.777 |

* **Model of Choice:** **Logistic Regression** is the best model for this enterprise project because it yields the highest **Recall (61.7%)** and **ROC-AUC (0.798)** while remaining fully explainable to non-technical business stakeholders (direct coefficient interpretation).

### Top 3 Predictive Drivers of Exit
1. **Systemic Overtime:** Working overtime is the single strongest indicator of exit risk (employees are **3.5x more likely to leave**).
2. **Frequent Travel:** Attrition rates jump to **25%** for employees who travel frequently (compared to 11% for non-travelers).
3. **Career Progression:** A promotion drought of 3+ years significantly increases the probability of voluntary exits.

---

## ⚡ Luxury App Features (Deployed on Vercel)

* **Interactive Risk Predictor:** HR personnel can input individual parameters (Age, Salary, Role, Overtime, Marital Status) to calculate the departure probability in real-time, utilizing our model's mathematical coefficients inside client-side JavaScript.
* **Financial ROI Simulator:** Estimates annual replacement leakage costs (using the industry-standard 1.5x salary multiplier) and projects savings. A 30% retention rate among flagged employees yields over **$500,000 in annual savings** for an organization of this size.
* **1-Page Executive PDF Report:** Generated programmatically using ReportLab with a high-end layout, presenting insights using business language (no machine learning jargon).

---

## 🛠️ How to Run Locally

### 1. Run the Jupyter Notebook
Open and run `analysis.ipynb` in your Jupyter environment. It contains standard markdown and code, plus interactive widgets for risk simulation.

### 2. Run the Web Dashboard
To run the interactive portal locally:
```bash
cd dashboard
python3 serve.py
```
Open [http://localhost:8000](http://localhost:8000) (or the port outputted in the console) in your browser.
