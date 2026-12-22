"""Build the standalone academy.xinzuo.it frontend. No private credentials required."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / "academy"
out = root / "dist-academy"
subprocess.run([sys.executable, str(root / "scripts/validate_academy.py")], check=True, cwd=root)
out.mkdir(exist_ok=True)
for name in "index.html styles.css app.js account.js privacy.html terms.html legal.js certificate.html certificate.js catalogue.js".split():
    shutil.copyfile(src / name, out / name)
shutil.copytree(src / "data", out / "data", dirs_exist_ok=True)
config = {
    "apiBase": os.environ.get("ACADEMY_API_BASE") or "https://xinzuo-academy-api.mazza-apps.workers.dev",
    "requireAuth": True,
    "companyName": "Xinzuo Europe",
    "privacyControllerName": "FCM SRLS",
    "privacyControllerAddress": "Via Benvenuto Cellini 15G, 04100 Latina (LT), Italia",
    "privacyControllerVat": "03086390592",
    "privacyContactName": "Dott. Francesco Claudio Mazza",
    "privacyContactEmail": "f.mazza@xinzuo-europe.com",
    "academyPublicUrl": "https://academy.xinzuo.it/",
}
(out / "config.js").write_text("window.XINZUO_ACADEMY_CONFIG = Object.freeze(" + json.dumps(config) + ");\n", encoding="utf-8")
(out / "_redirects").write_text("".join(
    f"/{lang}/* https://francescocmazza.github.io/xinzuo-kung-fu/{lang}/:splat 302\n"
    for lang in ("it", "en")
), encoding="utf-8")
(out / "_headers").write_text("/*\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff\n  Cache-Control: no-cache\n", encoding="utf-8")
for lang in ("it", "en"):
    data = json.loads((out / f"data/course.{lang}.json").read_text(encoding="utf-8"))
    assert any(m["mini_test"]["id"] == "base-care-mini" for m in data["levels"][0]["modules"])
assert "practiceId" in (out / "app.js").read_text(encoding="utf-8")
print("Standalone Academy build validated.")
