import pandas as pd
import matplotlib.pyplot as plt

# Load & Overview
df = pd.read_csv("titanic.csv")
print("Shape:", df.shape, "\n\nMissing Values:\n", df.isnull().sum(), "\n\nBasic Stats:\n", df.describe())

# Clean
df["Age"] = df["Age"].fillna(df["Age"].median())
df['Deck'] = df['Cabin'].fillna('U').apply(lambda c: str(c)[0])
df.drop(columns=["Cabin"], inplace=True)
df.dropna(inplace=True)

# Feature Engineering
df["AgeGroup"] = pd.cut(df["Age"], bins=[0,12,18,35,60,100], labels=["Child","Teen","Adult","Middle-Age","Senior"])
df["FamilySize"] = df["SibSp"] + df["Parch"] + 1

df["IsAlone"] = (df["FamilySize"] == 1).astype(int)
df['FareBin'] = pd.qcut(df['Fare'], 4, labels=['Low', 'Medium', 'High', 'Premium']).astype(str)

df["Title"] = df.Name.str.extract(' ([A-Za-z]+)\.', expand=False)
df["Title"] = df["Title"].replace(['Lady', 'Countess','Capt', 'Col', 'Don', 'Dr', 'Major', 'Rev', 'Sir', 'Jonkheer', 'Dona'], 'Rare')
df["Title"] = df["Title"].replace(['Mlle', 'Ms'], 'Miss')
df["Title"] = df["Title"].replace('Mme', 'Mrs')

# Analysis
sr = df["Survived"].mean() * 100
print(f"\nOverall Survival Rate: {sr:.2f}%")
print("\nBy Gender (%):\n",      df.groupby("Sex")["Survived"].mean() * 100)
print("\nBy Class (%):\n",       df.groupby("Pclass")["Survived"].mean() * 100)
print("\nBy Age Group (%):\n",   df.groupby("AgeGroup", observed=True)["Survived"].mean() * 100)
print("\nAvg Fare by Class:\n",  df.groupby("Pclass")["Fare"].mean())
print("\nBy Port (%):\n",        df.groupby("Embarked")["Survived"].mean() * 100)
print("\nBy Family Size (%):\n", df.groupby("FamilySize")["Survived"].mean() * 100)
print("\nSummary:\n", pd.DataFrame({"Total":[len(df)],"Survived":[df['Survived'].sum()],"Rate%":[round(sr,2)],"AvgAge":[round(df['Age'].mean(),1)],"AvgFare":[round(df['Fare'].mean(),2)]}).to_string(index=False))

# Export Summary and Chart Data for Web Dashboard
import json
dashboard_data = {
    "kpis": {
        "total_passengers": len(df),
        "survived": int(df['Survived'].sum()),
        "survival_rate": f"{sr:.1f}%",
        "avg_age": f"{df['Age'].mean():.1f}",
        "avg_fare": f"${df['Fare'].mean():.2f}"
    },
    "charts": {
        "overall": {"Survived": int(df["Survived"].sum()), "Did Not Survive": int((df["Survived"]==0).sum())},
        "gender": df.groupby("Sex")["Survived"].mean().mul(100).round(1).to_dict(),
        "class_survival": df.groupby("Pclass")["Survived"].mean().mul(100).round(1).rename({1:"1st", 2:"2nd", 3:"3rd"}).to_dict(),
        "age_group": df.groupby("AgeGroup", observed=True)["Survived"].mean().mul(100).round(1).to_dict(),
        "family_size": df.groupby("FamilySize")["Survived"].mean().mul(100).round(1).to_dict(),
        "class_fare": df.groupby("Pclass")["Fare"].mean().round(2).rename({1:"1st", 2:"2nd", 3:"3rd"}).to_dict(),
        "title": df.groupby("Title")["Survived"].mean().mul(100).round(1).to_dict(),
        "embarked": df.groupby("Embarked")["Survived"].mean().mul(100).round(1).rename({'C':'Cherbourg', 'Q':'Queenstown', 'S':'Southampton'}).to_dict(),
        "alone": df.groupby("IsAlone")["Survived"].mean().mul(100).round(1).rename({0:'With Family', 1:'Alone'}).to_dict(),
        "fare_bin": df.groupby("FareBin")["Survived"].mean().mul(100).round(1).to_dict()
    }
}
with open("public/summary.json", "w") as f:
    json.dump(dashboard_data, f)
print("Dashboard data saved to summary.json")
