# -*- coding: utf-8 -*-
"""
Helper script to vet and transform IMK questions.
"""
import json

def balance_options(opts, correct_idx, target_idx=None):
    """
    Ensures options are well-formed and can be placed at target_idx if desired.
    """
    if target_idx is not None and 0 <= target_idx < len(opts) and target_idx != correct_idx:
        opts = list(opts)
        opts[correct_idx], opts[target_idx] = opts[target_idx], opts[correct_idx]
        correct_idx = target_idx
    return opts, correct_idx

print("Helper ready.")
