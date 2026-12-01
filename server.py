import http.server
import json
import re
import socketserver
import urllib.parse
import urllib.request
from pathlib import Path

PORT = 8802
ROOT = Path(__file__).resolve().parent
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"


def find_hltb_id_by_name(name: str):
    q = urllib.parse.quote(name.strip())
    url = f"https://www.wikidata.org/w/api.php?action=wbsearchentities&search={q}&language=en&format=json&limit=5"
    req = urllib.request.Request(url, headers={"User-Agent": "GameDeckHub/1.0"})
    with urllib.request.urlopen(req, timeout=8) as r:
        res = json.loads(r.read().decode("utf-8"))
    ids = [x["id"] for x in res.get("search", [])]
    if not ids:
        return None
    ent_url = f"https://www.wikidata.org/w/api.php?action=wbgetentities&ids={'|'.join(ids)}&props=claims&format=json"
    req2 = urllib.request.Request(ent_url, headers={"User-Agent": "GameDeckHub/1.0"})
    with urllib.request.urlopen(req2, timeout=8) as r2:
        ents = json.loads(r2.read().decode("utf-8")).get("entities", {})
    for eid in ids:
        claims = ents.get(eid, {}).get("claims", {})
        if "P2816" in claims:
            return claims["P2816"][0]["mainsnak"]["datavalue"]["value"]
    return None


def fetch_hltb(url: str = "", name: str = ""):
    target_url = (url or "").strip()
    if not target_url and name:
        hid = find_hltb_id_by_name(name)
        if not hid:
            raise ValueError("No se encontró el juego en Wikidata/HLTB. Pega la URL directa de HLTB.")
        target_url = f"https://howlongtobeat.com/game/{hid}"
    if not re.match(r"^https://howlongtobeat\.com/game/\d+", target_url):
        raise ValueError("URL de HowLongToBeat inválida. Ej: https://howlongtobeat.com/game/129956")

    req = urllib.request.Request(target_url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=10) as r:
        html = r.read().decode("utf-8", errors="ignore")
    m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', html)
    if not m:
        raise ValueError("No se encontró __NEXT_DATA__ en HowLongToBeat")
    game = json.loads(m.group(1))["props"]["pageProps"]["game"]["data"]["game"][0]
    return {
        "hltbUrl": target_url,
        "nombre": game.get("game_name") or "",
        "imagenUrl": f"https://howlongtobeat.com/games/{game['game_image']}" if game.get("game_image") else "",
        "mainHrs": round((game.get("comp_main") or 0) / 3600),
        "plusHrs": round((game.get("comp_plus") or 0) / 3600),
        "comp100Hrs": round((game.get("comp_100") or 0) / 3600),
    }


class GameDeckHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/hltb":
            qs = urllib.parse.parse_qs(parsed.query)
            url = (qs.get("url") or [""])[0]
            name = (qs.get("name") or [""])[0]
            try:
                hltb = fetch_hltb(url=url, name=name)
                body = json.dumps({"ok": True, "hltb": hltb}, ensure_ascii=False).encode("utf-8")
                self.send_response(200)
            except Exception as e:
                body = json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False).encode("utf-8")
                self.send_response(400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()


class CleanHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = False


if __name__ == "__main__":
    httpd = CleanHTTPServer(("", PORT), GameDeckHandler)
    print(f"GameDeck server running at http://localhost:{PORT}", flush=True)
    httpd.serve_forever()
