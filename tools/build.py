#!/usr/bin/env python3
"""Assemble questions/*.json en data/questions.js (chargé par le site).

Usage : python3 tools/build.py
Pour ajouter une catégorie : déclare-la dans data/categories.js, ajoute un
fichier questions/<nom>.json (même format), puis relance ce script.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
REQUIRED = {"id", "category", "theme", "question", "options", "answers",
            "explanation", "options_explanations", "source"}


def main():
    questions, ids = [], set()
    for path in sorted((ROOT / "questions").glob("*.json")):
        for q in json.loads(path.read_text(encoding="utf-8")):
            missing = REQUIRED - q.keys()
            if missing:
                sys.exit(f"{path.name} {q.get('id')}: champs manquants {missing}")
            if q["id"] in ids:
                sys.exit(f"id en double : {q['id']}")
            n = len(q["options"])
            if n < 2 or len(q["options_explanations"]) != n:
                sys.exit(f"{q['id']}: options / explications incohérentes")
            if not q["answers"] or any(not 0 <= a < n for a in q["answers"]):
                sys.exit(f"{q['id']}: index de réponse invalide")
            ids.add(q["id"])
            questions.append(q)
    out = ROOT / "data" / "questions.js"
    out.write_text(
        "// Fichier généré par tools/build.py à partir de questions/*.json. Ne pas éditer.\n"
        "window.QUIZ_QUESTIONS = "
        + json.dumps(questions, ensure_ascii=False, indent=1)
        + ";\n",
        encoding="utf-8",
    )
    by_cat = {}
    for q in questions:
        by_cat[q["category"]] = by_cat.get(q["category"], 0) + 1
    print(f"{len(questions)} questions -> {out.relative_to(ROOT)} {by_cat}")


if __name__ == "__main__":
    main()
