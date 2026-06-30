import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.metrics import classification_report, confusion_matrix, roc_curve, roc_auc_score, precision_recall_fscore_support
from sklearn.utils.class_weight import compute_sample_weight

# Ensure directories exist
os.makedirs('charts', exist_ok=True)

# Set custom luxury plotting style
plt.style.use('seaborn-v0_8-whitegrid')
plt.rcParams['font.sans-serif'] = 'Helvetica Neue'
plt.rcParams['font.family'] = 'sans-serif'
plt.rcParams['text.color'] = '#1E293B'
plt.rcParams['axes.labelcolor'] = '#1E293B'
plt.rcParams['xtick.color'] = '#475569'
plt.rcParams['ytick.color'] = '#475569'
plt.rcParams['grid.color'] = '#E2E8F0'
plt.rcParams['grid.linestyle'] = '--'
plt.rcParams['grid.linewidth'] = 0.5
plt.rcParams['axes.edgecolor'] = '#E2E8F0'

# Colors
PRIMARY = '#0F172A'    # Dark slate
SECONDARY = '#E11D48'  # Rose / Coral
ACCENT = '#0D9488'     # Teal
MUTED = '#64748B'      # Slate gray
LIGHT_BG = '#F8FAFC'   # Off-white

# Load data
df = pd.read_csv('HR_Attrition.csv')
print("Dataset Loaded. Shape:", df.shape)

# Attrition rate
attrition_count = df['Attrition'].value_counts()
attrition_rate = (attrition_count['Yes'] / df.shape[0]) * 100
print(f"Attrition count: {attrition_count}")
print(f"Attrition rate: {attrition_rate:.2f}%")

# Numeric vs Categorical
num_cols = df.select_dtypes(include=[np.number]).columns.tolist()
cat_cols = df.select_dtypes(exclude=[np.number]).columns.tolist()
print(f"Numeric: {len(num_cols)} columns, Categorical: {len(cat_cols)} columns")

# Drop constant or irrelevant columns
drop_cols = ['EmployeeCount', 'Over18', 'StandardHours', 'EmployeeNumber']
df_clean = df.drop(columns=drop_cols)
print(f"Dropped: {drop_cols}. Clean shape: {df_clean.shape}")

# Map Attrition to 1/0
df_clean['Attrition'] = df_clean['Attrition'].map({'Yes': 1, 'No': 0})

# EDA calculations for charts
# 1. Attrition by Department and Job Role
dept_job_attr = df_clean.groupby(['Department', 'JobRole'])['Attrition'].mean().reset_index()
dept_job_attr['AttritionRate'] = dept_job_attr['Attrition'] * 100

plt.figure(figsize=(12, 7))
sns.barplot(data=dept_job_attr, y='JobRole', x='AttritionRate', hue='Department', palette=[PRIMARY, SECONDARY, ACCENT])
plt.title('Attrition Rate (%) by Department and Job Role', fontsize=14, fontweight='bold', pad=15)
plt.xlabel('Attrition Rate (%)', fontsize=12, labelpad=10)
plt.ylabel('Job Role', fontsize=12, labelpad=10)
plt.tight_layout()
plt.savefig('charts/dept_job_role_attrition.png', dpi=300)
plt.close()

# 2. Box plot comparing Monthly Income
plt.figure(figsize=(8, 6))
sns.boxplot(data=df_clean, x='Attrition', y='MonthlyIncome', palette=[PRIMARY, SECONDARY])
plt.xticks([0, 1], ['Stayed (No)', 'Left (Yes)'])
plt.title('Monthly Income Distribution: Stayed vs Left', fontsize=14, fontweight='bold', pad=15)
plt.xlabel('Attrition Status', fontsize=12, labelpad=10)
plt.ylabel('Monthly Income ($)', fontsize=12, labelpad=10)
plt.tight_layout()
plt.savefig('charts/monthly_income_comparison.png', dpi=300)
plt.close()

# Preprocessing for Modeling
# Get dummies for categorical features (excluding Attrition)
features = df_clean.drop(columns=['Attrition'])
X = pd.get_dummies(features, drop_first=True)
y = df_clean['Attrition']

# Save encoded column names for feature importances later
feature_names = X.columns.tolist()

# Split train/test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Models
# 1. Logistic Regression
lr_model = LogisticRegression(class_weight='balanced', random_state=42, max_iter=1000)
lr_model.fit(X_train_scaled, y_train)

# 2. Random Forest
rf_model = RandomForestClassifier(class_weight='balanced', random_state=42, n_estimators=200)
rf_model.fit(X_train_scaled, y_train)

# 3. Gradient Boosting
# Compute sample weights for imbalanced class handling
sample_weights = compute_sample_weight(class_weight='balanced', y=y_train)
gb_model = GradientBoostingClassifier(random_state=42, n_estimators=200)
gb_model.fit(X_train_scaled, y_train, sample_weight=sample_weights)

# Evaluate Models
models = {
    'Logistic Regression': lr_model,
    'Random Forest': rf_model,
    'Gradient Boosting': gb_model
}

results = []
for name, model in models.items():
    y_pred = model.predict(X_test_scaled)
    y_prob = model.predict_proba(X_test_scaled)[:, 1]
    
    # Metrics
    precision, recall, f1, _ = precision_recall_fscore_support(y_test, y_pred, average='binary')
    roc_auc = roc_auc_score(y_test, y_prob)
    
    results.append({
        'Model': name,
        'Precision': precision,
        'Recall': recall,
        'F1-Score': f1,
        'ROC-AUC': roc_auc
    })

df_results = pd.DataFrame(results)
print("\nModel Comparison Table:")
print(df_results.to_string(index=False))

# Best model by F1-score (or ROC-AUC)
best_model_name = df_results.sort_values(by='F1-Score', ascending=False).iloc[0]['Model']
best_model = models[best_model_name]
print(f"\nBest Model: {best_model_name}")

# Confusion matrix for best model
y_pred_best = best_model.predict(X_test_scaled)
cm = confusion_matrix(y_test, y_pred_best)

plt.figure(figsize=(7, 6))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', cbar=False,
            annot_kws={'size': 14, 'weight': 'bold'},
            linewidths=0.5, linecolor='#E2E8F0')
plt.title(f'Confusion Matrix: {best_model_name} (Best Model)', fontsize=14, fontweight='bold', pad=15)
plt.ylabel('Actual Class', fontsize=12, labelpad=10)
plt.xlabel('Predicted Class', fontsize=12, labelpad=10)
plt.xticks([0.5, 1.5], ['Stayed (0)', 'Left (1)'])
plt.yticks([0.5, 1.5], ['Stayed (0)', 'Left (1)'])
plt.tight_layout()
plt.savefig('charts/confusion_matrix_heatmap.png', dpi=300)
plt.close()

# Feature importance for best model
if best_model_name == 'Logistic Regression':
    # Use absolute coefficients
    importances = np.abs(best_model.coef_[0])
else:
    importances = best_model.feature_importances_

df_feat_imp = pd.DataFrame({
    'Feature': feature_names,
    'Importance': importances
}).sort_values(by='Importance', ascending=False)

top_10_feats = df_feat_imp.head(10)

plt.figure(figsize=(10, 6))
sns.barplot(data=top_10_feats, x='Importance', y='Feature', palette='crest_r')
plt.title(f'Top 10 Feature Importances: {best_model_name}', fontsize=14, fontweight='bold', pad=15)
plt.xlabel('Importance Score', fontsize=12, labelpad=10)
plt.ylabel('Feature', fontsize=12, labelpad=10)
plt.tight_layout()
plt.savefig('charts/feature_importance.png', dpi=300)
plt.close()

# ROC Curve Comparison (Bonus)
plt.figure(figsize=(8, 6))
for name, model in models.items():
    y_prob = model.predict_proba(X_test_scaled)[:, 1]
    fpr, tpr, _ = roc_curve(y_test, y_prob)
    auc_val = roc_auc_score(y_test, y_prob)
    plt.plot(fpr, tpr, label=f'{name} (AUC = {auc_val:.3f})', linewidth=2)

plt.plot([0, 1], [0, 1], 'k--', linewidth=1, color=MUTED)
plt.xlim([0.0, 1.0])
plt.ylim([0.0, 1.05])
plt.title('ROC Curve Comparison', fontsize=14, fontweight='bold', pad=15)
plt.xlabel('False Positive Rate (FPR)', fontsize=12, labelpad=10)
plt.ylabel('True Positive Rate (TPR)', fontsize=12, labelpad=10)
plt.legend(loc="lower right", frameon=True, facecolor=LIGHT_BG, edgecolor='#E2E8F0')
plt.tight_layout()
plt.savefig('charts/roc_curve_comparison.png', dpi=300)
plt.close()

print("\nAll charts generated and saved successfully.")
