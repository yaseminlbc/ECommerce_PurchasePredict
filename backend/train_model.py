import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
import joblib

print("Veri yükleniyor ve model eğitiliyor...")
df = pd.read_csv('online_shoppers_intention.csv').dropna()
df['Weekend'] = df['Weekend'].astype(int)
df['Revenue'] = df['Revenue'].astype(int)
df = pd.get_dummies(df, columns=['VisitorType', 'Month'], drop_first=True)

X = df.drop('Revenue', axis=1)
y = df['Revenue']

columns_to_scale = ['Administrative', 'Administrative_Duration', 'Informational', 
                    'Informational_Duration', 'ProductRelated', 'ProductRelated_Duration', 
                    'BounceRates', 'ExitRates', 'PageValues']

scaler = StandardScaler()
X_scaled = X.copy()
X_scaled[columns_to_scale] = scaler.fit_transform(X[columns_to_scale])

log_model = LogisticRegression(max_iter=1000, random_state=42)
log_model.fit(X_scaled, y)

# Modeli, Scaler'ı ve Sütunları kaydediyoruz
joblib.dump(log_model, 'log_model.pkl')
joblib.dump(scaler, 'scaler.pkl')
joblib.dump(X.columns, 'model_columns.pkl')

print("Harika! Model ve Scaler başarıyla 'pkl' olarak kaydedildi!")
