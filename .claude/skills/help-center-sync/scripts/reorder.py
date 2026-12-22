#!/usr/bin/env python3
"""Renumérote `order` dans chaque module du centre d'aide.

Ordre alphabétique du titre français (sans tenir compte des accents ni de la
casse), à partir de 1. Le même numéro est reporté sur le jumeau anglais.
À lancer depuis la racine du dépôt.
"""
import glob
import os
import re
import unicodedata


def sort_key(title):
    return unicodedata.normalize("NFD", title).encode("ascii", "ignore").decode().lower()


def set_order(path, value):
    text = open(path, encoding="utf-8").read()
    new = re.sub(r"^order: .*$", f"order: {value}", text, count=1, flags=re.M)
    if new != text:
        open(path, "w", encoding="utf-8").write(new)


modules = {}
for path in glob.glob("content/fr/aide/*/*.md"):
    text = open(path, encoding="utf-8").read()
    title = re.search(r'^title: "(.*)"$', text, re.M).group(1)
    current = re.search(r"^order: (.*)$", text, re.M).group(1).strip()
    modules.setdefault(path.split("/")[-2], []).append((title, path, current))

changes = 0
for module, articles in sorted(modules.items()):
    articles.sort(key=lambda a: sort_key(a[0]))
    for index, (title, path, current) in enumerate(articles, 1):
        twin = path.replace("/fr/", "/en/", 1)
        twin_order = None
        if os.path.exists(twin):
            m = re.search(r"^order: (.*)$", open(twin, encoding="utf-8").read(), re.M)
            twin_order = m.group(1).strip() if m else None
        if current != str(index) or (twin_order is not None and twin_order != str(index)):
            print(f"{module}: {title}: {current} -> {index}")
            changes += 1
        set_order(path, index)
        if os.path.exists(twin):
            set_order(twin, index)

print(f"{changes} fiche(s) renumérotée(s)")
