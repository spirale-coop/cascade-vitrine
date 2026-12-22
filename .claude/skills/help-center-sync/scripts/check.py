#!/usr/bin/env python3
"""Contrôles du centre d'aide, à lancer depuis la racine du dépôt.

Signale :
- une fiche FR sans jumeau EN (ou l'inverse) ;
- des jumeaux qui divergent : order, status, needs, glossary, moduleSlug,
  nombre de titres, de questions fréquentes, chemins d'images ;
- un lien interne vers une fiche qui n'existe pas, ou un lien EN qui ne
  commence pas par /en/aide/ ;
- une image référencée absente de public/ ;
- un slug de glossaire absent de app/data/aide-glossaire.json ;
- un `needs` qui ne correspond à aucune fiche ;
- un texte interne de Notion publié (Storyboard, Points à trancher…) ;
- un placeholder %ORDER% oublié.
Code de sortie 1 s'il y a au moins un problème.
"""
import glob
import json
import os
import re
import sys

problems = []
INTERNAL = ["Points à trancher", "Storyboard", "Vérifiée sur le code"]


def front(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    data = {}
    if m:
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                data[k.strip()] = v.strip()
    return data


def body(text):
    return re.sub(r"^---\n.*?\n---\n", "", text, count=1, flags=re.S)


def as_list(value):
    return re.findall(r'"([^"]*)"', value or "")


glossary = {t["slug"] for t in json.load(open("app/data/aide-glossaire.json", encoding="utf-8"))}
glossary_en = {t["slug"] for t in json.load(open("app/data/aide-glossaire.en.json", encoding="utf-8"))}
if glossary != glossary_en:
    problems.append(f"glossaires FR/EN : slugs différents {sorted(glossary ^ glossary_en)}")

fr_files = {p.split("content/fr/aide/")[1]: p for p in glob.glob("content/fr/aide/*/*.md")}
en_files = {p.split("content/en/aide/")[1]: p for p in glob.glob("content/en/aide/*/*.md")}
slugs = {k.split("/")[1][:-3] for k in fr_files}
paths = {k[:-3] for k in fr_files}

for rel in sorted(set(fr_files) ^ set(en_files)):
    problems.append(f"{rel} : jumeau manquant en {'EN' if rel in fr_files else 'FR'}")

for rel, fr_path in sorted(fr_files.items()):
    fr_text = open(fr_path, encoding="utf-8").read()
    fr = front(fr_text)
    fr_body = body(fr_text)
    if "%ORDER%" in fr_text:
        problems.append(f"{rel} : placeholder %ORDER% oublié")
    for word in INTERNAL:
        if word in fr_body:
            problems.append(f"{rel} : texte interne publié « {word} »")
    for g in as_list(fr.get("glossary")):
        if g not in glossary:
            problems.append(f"{rel} : terme de glossaire inconnu {g}")
    for n in as_list(fr.get("needs")):
        if n not in slugs:
            problems.append(f"{rel} : needs inconnu {n}")
    for link in re.findall(r"\]\((/aide/[^)#]+)\)", fr_body):
        target = link[len("/aide/"):].strip("/")
        if target.count("/") == 1 and not target.split("/")[1].endswith((".png", ".jpg", ".jpeg", ".gif", ".webp")):
            if target not in paths:
                problems.append(f"{rel} : lien vers une fiche inexistante {link}")
    fr_imgs = re.findall(r"!\[[^\]]*\]\(([^)]+)\)", fr_body)
    for img in fr_imgs:
        if not os.path.exists("public" + img):
            problems.append(f"{rel} : image absente public{img}")

    en_path = en_files.get(rel)
    if not en_path:
        continue
    en_text = open(en_path, encoding="utf-8").read()
    en = front(en_text)
    en_body = body(en_text)
    for key in ["moduleSlug", "order", "status", "needs", "glossary", "video", "videoStatus"]:
        if fr.get(key) != en.get(key):
            problems.append(f"{rel} : {key} différent FR={fr.get(key)} EN={en.get(key)}")
    for label, pattern in [("titres", r"^#{2,3} "), ("questions", r"^:::accordion-item")]:
        a, b = len(re.findall(pattern, fr_body, re.M)), len(re.findall(pattern, en_body, re.M))
        if a != b:
            problems.append(f"{rel} : {label} FR={a} EN={b}")
    if fr_imgs != re.findall(r"!\[[^\]]*\]\(([^)]+)\)", en_body):
        problems.append(f"{rel} : images différentes entre FR et EN")
    for link in re.findall(r"\]\((/[^)]*aide/[^)]*)\)", en_body):
        if link.startswith("/aide/") and not re.search(r"\.(png|jpe?g|gif|webp)$", link):
            problems.append(f"{rel} : lien EN sans /en/ {link}")
        if link.startswith("/en/aide/") and link[len("/en/aide/"):].strip("/") not in paths:
            problems.append(f"{rel} : lien EN vers une fiche inexistante {link}")
    for word in INTERNAL:
        if word in en_body:
            problems.append(f"{rel} (EN) : texte interne publié « {word} »")

empty = [rel for rel, p in fr_files.items() if not body(open(p, encoding="utf-8").read()).strip()]
print(f"{len(fr_files)} fiches FR, {len(en_files)} fiches EN, {len(empty)} sans contenu")
no_images = [rel for rel, p in fr_files.items()
             if body(open(p, encoding="utf-8").read()).strip() and "![" not in open(p, encoding="utf-8").read()]
if no_images:
    print("Fiches rédigées sans aucune image (à compléter ?) :")
    for rel in sorted(no_images):
        print("  -", rel)
if problems:
    print(f"\n{len(problems)} problème(s) :")
    for p in problems:
        print("  -", p)
    sys.exit(1)
print("Aucun problème.")
