from flask import Flask, request, jsonify
from model import detect_anomaly

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({
        'status': 'AI Engine is running',
        'endpoints': {
            '/detect': 'POST - Detect anomalies in risk scores'
        }
    })

@app.route('/detect', methods=['POST'])
def detect():
    try:
        data = request.json
        if not data or 'riskScore' not in data:
            return jsonify({'error': 'Risk score is required'}), 400
            
        risk_score = float(data['riskScore'])
        
        # Determine if risk score is an anomaly
        result = detect_anomaly(risk_score)
        
        return jsonify({
            'success': True,
            'riskScore': risk_score,
            'result': result
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("AI Engine starting on port 5000...")
    app.run(host='0.0.0.0', port=5000, debug=True)
