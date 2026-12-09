#!/usr/bin/env python3
"""gh.py – litet GitHub-skal. Använd: python3 gh.py repo <namn> | create <namn>"""
import json, re, sys, urllib.request

ENV = open("/opt/data/.env", encoding="utf-8").read()
KEY = re.search(r"^GITHUB_API_KEY=(.*)$", ENV, re.M).group(1).strip().strip('"').strip("'")
API = "https://api.github.com"


def req(path, method="GET", data=None):
    r = urllib.request.Request(API + path, method=method,
                               data=json.dumps(data).encode() if data else None,
                               headers={"Authorization": "Bearer " + KEY,
                                        "Accept": "application/vnd.github+json"})
    return json.load(urllib.request.urlopen(r))


if __name__ == "__main__":
    cmd, name = sys.argv[1], sys.argv[2]
    if cmd == "repo":
        try:
            d = req(f"/repos/magnusfroste/{name}")
            print("EXISTS", d["full_name"], d["default_branch"], d["permissions"])
        except Exception as e:
            print("NO", e)
    elif cmd == "create":
        d = req("/user/repos", "POST", {"name": name, "private": False,
                                        "description": "Konsumentkollen – skolapp: jämförpris, erbjudanden och konsumentinformation, HKK åk 4–6",
                                        "has_issues": False, "has_wiki": False})
        print("CREATED", d["full_name"], d["clone_url"])
