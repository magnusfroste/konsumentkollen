#!/usr/bin/env python3
"""run_mp3.py – läser nyckeln ur /opt/data/.env och kör mp3.py."""
import os, re, subprocess, sys
env = open("/opt/data/.env", encoding="utf-8").read()
m = re.search(r"^MCP_SHIPHOLM_API_KEY=(.*)$", env, re.M)
key = m.group(1).strip().strip('"').strip("'")
here = os.path.dirname(os.path.abspath(__file__))
e = dict(os.environ, SHIPHOLM_API_KEY=key)
sys.exit(subprocess.call([sys.executable, os.path.join(here, "mp3.py")], env=e, cwd=here))
