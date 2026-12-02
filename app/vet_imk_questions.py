# -*- coding: utf-8 -*-
"""
vet_imk_questions.py
Meticulously vets all 165 IMK questions:
1. Replaces non-marketing questions (Incoterms, bill of lading, trade contracts, warehouse logistics, pure customs clearance).
2. Balances all multiple-choice options in length and detail so the correct answer is not obvious.
3. Distributes correctOptionIndex across 0, 1, 2, 3.
4. Assigns explicit difficulty: 'easy' (Active Recall), 'medium' (Comprehension), 'hard' (Advance Application >= 30%).
"""

import json
import re

# Load dump
with open('all_imk_questions_dump.json', 'r', encoding='utf-8') as f:
    questions = json.load(f)

print(f"Loaded {len(questions)} questions.")
