"""Read-only statistics of your own YouTube channel. Standard library only.

  python youtube_stats.py                     table of all uploads (public counts + analytics)
  python youtube_stats.py --retention VIDEOID [--timeline zaman.json]
                                              audience retention of one video; with a timeline file the
                                              curve is printed per mm:ss with the sentence number (find where viewers leave)
  python youtube_stats.py --selftest

First run opens the browser once for consent. Files live OUTSIDE the repo, in %USERPROFILE%/.youtube_stats/:
  client_secret.json  (you download it: Google Cloud > Google Auth platform > Clients > Desktop app)
  token.json          (written here; delete it to sign in again or switch channel)
Not included: thumbnail impressions / click-through rate (only in the bulk Reporting API); read them in Studio.
"""
import base64
import datetime as dt
import hashlib
import json
import secrets
import sys
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

DIR = Path.home() / ".youtube_stats"
SCOPES = "https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly"
TOKEN_URL = "https://oauth2.googleapis.com/token"
METRICS = "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained"


def call(url, data=None, token=None):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode() if data else None,
                                 headers={"Authorization": f"Bearer {token}"} if token else {})
    try:
        return json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode(errors='replace')[:600]}")


def login(client):
    """Loopback + PKCE flow for desktop apps; returns the token response."""
    verifier, state = secrets.token_urlsafe(64), secrets.token_urlsafe(16)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    got = {}

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(self.path).query))
            if q.get("state") == state:
                got.update(q)
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(b"Done. You can close this tab.")

        def log_message(self, *args):
            pass

    with HTTPServer(("127.0.0.1", 0), Handler) as srv:
        redirect = f"http://127.0.0.1:{srv.server_port}"
        url = "https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode(dict(
            client_id=client["client_id"], redirect_uri=redirect, response_type="code", scope=SCOPES,
            state=state, code_challenge=challenge, code_challenge_method="S256", access_type="offline", prompt="consent"))
        print("Opening the browser. If nothing opens, visit:\n" + url, flush=True)
        webbrowser.open(url)
        srv.timeout = 300
        end = dt.datetime.now() + dt.timedelta(seconds=300)
        while not got and dt.datetime.now() < end:
            srv.handle_request()
    if "code" not in got:
        sys.exit("No consent received: " + got.get("error", "timed out"))
    return call(TOKEN_URL, dict(client_id=client["client_id"], client_secret=client["client_secret"], code=got["code"],
                                code_verifier=verifier, grant_type="authorization_code", redirect_uri=redirect))


def access_token():
    secret = DIR / "client_secret.json"
    if not secret.exists():
        sys.exit(f"Missing {secret}")
    client = json.loads(secret.read_text(encoding="utf-8"))["installed"]
    saved = DIR / "token.json"
    if saved.exists():
        body = dict(client_id=client["client_id"], client_secret=client["client_secret"], grant_type="refresh_token",
                    refresh_token=json.loads(saved.read_text())["refresh_token"])
        req = urllib.request.Request(TOKEN_URL, data=urllib.parse.urlencode(body).encode())
        try:
            return json.load(urllib.request.urlopen(req, timeout=60))["access_token"]
        except urllib.error.HTTPError as e:
            if b"invalid_grant" not in e.read():      # expired or revoked: sign in again; anything else is a real error
                raise
    t = login(client)
    saved.write_text(json.dumps({"refresh_token": t["refresh_token"]}))
    return t["access_token"]


def timestamp(ratio, tl):
    """ratio of video length -> 'm:ss s<sentence number>' using zaman.json (cumleler[i].bas, sure)."""
    t = ratio * tl["sure"]
    n = max(i for i, c in enumerate(tl["cumleler"], 1) if c["bas"] <= t + 1e-9)
    return f"{int(t // 60)}:{int(t % 60):02} s{n:<3}"


def merge(videos, report):
    """videos: Data API items; report: Analytics response. One row per video, newest first."""
    names = [c["name"] for c in report["columnHeaders"]]
    by_id = {r[0]: dict(zip(names, r)) for r in report.get("rows", [])}
    return sorted(({"id": v["id"], "title": v["snippet"]["title"], "date": v["snippet"]["publishedAt"][:10],
                    "status": v["status"]["privacyStatus"], "public": v["statistics"], "analytics": by_id.get(v["id"])}
                   for v in videos), key=lambda r: r["date"], reverse=True)


def main():
    token = access_token()
    data = lambda path, **q: call(f"https://www.googleapis.com/youtube/v3/{path}?" + urllib.parse.urlencode(q), token=token)
    query = lambda **q: call("https://youtubeanalytics.googleapis.com/v2/reports?" + urllib.parse.urlencode(dict(
        ids="channel==MINE", startDate="2020-01-01", endDate=dt.date.today().isoformat(), **q)), token=token)
    if "--retention" in sys.argv:
        video = sys.argv[sys.argv.index("--retention") + 1]
        rep = query(metrics="audienceWatchRatio", dimensions="elapsedVideoTimeRatio", filters=f"video=={video}")
        tl = json.loads(Path(sys.argv[sys.argv.index("--timeline") + 1]).read_text(encoding="utf-8")) if "--timeline" in sys.argv else None
        for ratio, watch in rep.get("rows", []):
            when = f"{timestamp(ratio, tl)}  " if tl else ""
            print(f"{when}{ratio:5.2f}  {watch:6.2f}  {'#' * round(watch * 50)}")
        return print("rows:", len(rep.get("rows", [])), "(empty = not enough data yet)")
    channel = data("channels", part="snippet,contentDetails", mine="true")["items"][0]
    ids, page = [], ""
    while page is not None:
        res = data("playlistItems", part="contentDetails", maxResults=50, pageToken=page,
                   playlistId=channel["contentDetails"]["relatedPlaylists"]["uploads"])
        ids += [i["contentDetails"]["videoId"] for i in res["items"]]
        page = res.get("nextPageToken")
    videos = [v for k in range(0, len(ids), 50)
              for v in data("videos", part="snippet,statistics,status", id=",".join(ids[k:k + 50]))["items"]]
    rows = merge(videos, query(metrics=METRICS, dimensions="video", sort="-views", maxResults=200))
    print(f"Channel: {channel['snippet']['title']} · {len(rows)} videos · {dt.date.today()}")
    print("date       | status   | views | likes | comments | min watched | avg sec | avg % | subs | id | title")
    for r in rows:
        p, a = r["public"], r["analytics"] or {}
        print(" | ".join(str(x) for x in (r["date"], r["status"], p.get("viewCount", "-"), p.get("likeCount", "-"), p.get("commentCount", "-"),
                                          a.get("estimatedMinutesWatched", "-"), a.get("averageViewDuration", "-"),
                                          a.get("averageViewPercentage", "-"), a.get("subscribersGained", "-"), r["id"], r["title"])))
    (DIR / f"stats_{dt.date.today()}.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False), encoding="utf-8")
    print("Analytics columns lag by a few days; '-' = no data yet.")


def selftest():
    v = lambda i, d: {"id": i, "snippet": {"title": i, "publishedAt": d + "T00:00:00Z"}, "status": {"privacyStatus": "public"}, "statistics": {}}
    rows = merge([v("a", "2026-01-01"), v("b", "2026-02-01")],
                 {"columnHeaders": [{"name": "video"}, {"name": "views"}], "rows": [["a", 7]]})
    assert [r["id"] for r in rows] == ["b", "a"] and rows[0]["analytics"] is None and rows[1]["analytics"]["views"] == 7
    tl = {"sure": 100, "cumleler": [{"bas": 0}, {"bas": 40}, {"bas": 70}]}
    assert timestamp(0.5, tl) == "0:50 s2  " and timestamp(0.0, tl).startswith("0:00 s1")
    print("selftest OK")


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    selftest() if "--selftest" in sys.argv else main()
