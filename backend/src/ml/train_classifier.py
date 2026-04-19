import json
from pathlib import Path
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

MODEL_PATH = Path(__file__).resolve().parent / 'model.pkl'

# Simple training data for a small classifier
examples = [
    ('Need pricing details for the premium plan', 'sales'),
    ('What are the costs for onboarding?', 'sales'),
    ('I want to buy multiple licenses', 'sales'),
    ('I have an issue with my account login', 'support'),
    ('My order did not arrive on time', 'support'),
    ('I need help resetting my password', 'support'),
    ('Great product, but can you add more reports?', 'feedback'),
    ('I like the dashboard, it is helpful', 'feedback'),
    ('Please add a feature to export to Excel', 'feedback'),
    ('Hello, I have a general question about services', 'general'),
    ('Can you tell me your business hours?', 'general'),
    ('I am interested in learning more about your company', 'general'),
]

texts = [text for text, label in examples]
labels = [label for text, label in examples]

pipeline = Pipeline([
    ('tfidf', TfidfVectorizer(ngram_range=(1, 2), stop_words='english')),
    ('clf', LogisticRegression(max_iter=500)),
])

pipeline.fit(texts, labels)
joblib.dump(pipeline, MODEL_PATH)
print(json.dumps({'model_path': str(MODEL_PATH), 'status': 'trained'}))
