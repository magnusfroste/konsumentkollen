#!/usr/bin/env python3
"""pusha.py – init, commit och push till magnusfroste/konsumentkollen (main)."""
import os, re, subprocess

ENV = open("/opt/data/.env", encoding="utf-8").read()
KEY = re.search(r"^GITHUB_API_KEY=(.*)$", ENV, re.M).group(1).strip().strip('"').strip("'")
HÄR = os.path.dirname(os.path.abspath(__file__))
URL = f"https://x-access-token:{KEY}@github.com/magnusfroste/konsumentkollen.git"


def git(*a, check=True):
    r = subprocess.run(["git", "-c", "user.name=Hermes", "-c", "user.email=hermes@froste.eu"] + list(a),
                       cwd=HÄR, capture_output=True, text=True)
    print("$ git", " ".join(a), "->", r.returncode, (r.stdout + r.stderr).strip()[:300])
    if check and r.returncode:
        raise SystemExit(1)
    return r


if not os.path.isdir(os.path.join(HÄR, ".git")):
    git("init", "-b", "main")
git("remote", "remove", "origin", check=False)
git("remote", "add", "origin", URL)
git("add", "-A")
git("commit", "-m", "Konsumentkollen: jämförpris, erbjudanden och konsumentinformation (HKK åk 4–6)", check=False)
git("branch", "-M", "main")
git("push", "-u", "origin", "HEAD:main")
git("log", "--oneline", "-1")
git("status", "--porcelain")
