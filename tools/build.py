#!/usr/bin/env python3
"""Assemble questions/*.json en data/questions.js et fiches/*.md en data/fiches.js.

Usage : python3 tools/build.py   (nécessite : pip install markdown)
Fiches : un fichier fiches/<id de catégorie>--<NN>-<nom>.md par fiche, qui commence
par un titre « # … ». Elles s'affichent dans l'onglet Réviser, dans l'ordre des noms.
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
    build_fiches()


def build_fiches():
    try:
        import markdown
    except ImportError:
        sys.exit("Installe le module markdown : pip install markdown")
    fiches = []
    for path in sorted((ROOT / "fiches").glob("*.md")):
        section, _, _ = path.stem.partition("--")
        text = path.read_text(encoding="utf-8")
        title = next((l[2:].strip() for l in text.splitlines() if l.startswith("# ")), path.stem)
        html = markdown.markdown(text, extensions=["tables", "sane_lists"])
        fiches.append({"id": path.stem, "section": section, "title": title, "html": html})
    out = ROOT / "data" / "fiches.js"
    out.write_text(
        "// Fichier généré par tools/build.py à partir de fiches/*.md. Ne pas éditer.\n"
        "window.QUIZ_FICHES = " + json.dumps(fiches, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"{len(fiches)} fiches -> {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
