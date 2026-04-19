import argparse
import json
from pathlib import Path
import joblib

MODEL_PATH = Path(__file__).resolve().parent / 'model.pkl'

parser = argparse.ArgumentParser(description='Classify inquiry text into category')
parser.add_argument('--subject', required=True, help='Inquiry subject')
parser.add_argument('--message', required=True, help='Inquiry message')
args = parser.parse_args()

if not MODEL_PATH.exists():
    raise FileNotFoundError(f'Model file not found at {MODEL_PATH}. Run train_classifier.py first.')

pipeline = joblib.load(MODEL_PATH)
text = f"{args.subject} {args.message}"
prediction = pipeline.predict([text])[0]
probabilities = pipeline.predict_proba([text])[0].tolist()
labels = list(pipeline.classes_)
output = {
    'category': prediction,
    'confidence': max(probabilities),
    'scores': dict(zip(labels, probabilities)),
}
print(json.dumps(output))
