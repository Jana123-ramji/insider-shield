import numpy as np
from sklearn.ensemble import IsolationForest

class ThreatDetector:
    def __init__(self):
        # We assume risk scores are between 0 and 100.
        # Isolation Forest detects outliers (anomalies) in the data.
        self.model = IsolationForest(contamination=0.1, random_state=42)
        
        # Train with some dummy data to initialize the model.
        # Most data is normal (low risk 10-40) with few high risks (80-100)
        X_train = np.array([
            25, 30, 15, 20, 35, 10, 40, 22, 18, 28,  # Normal
            85, 95, 90, 88                           # Anomalies
        ]).reshape(-1, 1)
        
        self.model.fit(X_train)
        print("Isolation Forest Model Trained successfully.")

    def predict(self, risk_score):
        # Result: 1 for inliers (Normal), -1 for outliers (Anomaly)
        prediction = self.model.predict(np.array([[risk_score]]))
        if prediction[0] == -1:
            return "ANOMALY"
        else:
            return "NORMAL"

# Singleton instance
detector = ThreatDetector()

def detect_anomaly(risk_score):
    return detector.predict(risk_score)
