"""Google Trends : flux RSS public « Recherches tendance » (sans clé).

Google ne propose pas d'API publique générale pour Trends ; ce flux RSS est la source
officielle librement accessible. Le trafic est donné en ordre de grandeur (« 2000+ »)
et affiché tel quel.
"""
from __future__ import annotations

import re
import xml.etree.ElementTree as ET
from urllib.parse import urlencode
from email.utils import parsedate_to_datetime

from ..http import Http

RSS = "https://trends.google.com/trending/rss"
NS = {"ht": "https://trends.google.com/trending/rss"}


def parse_traffic(label: str | None) -> int | None:
    """'2000+' -> 2000, '1M+' -> 1 000 000, '50K+' -> 50 000, '1,000+' -> 1000."""
    if not label:
        return None
    m = re.match(r"\s*([\d.,]+)\s*([KkMm])?", label)
    if not m:
        return None
    num = float(m.group(1).replace(",", "").replace(" ", ""))
    mult = {"k": 1_000, "m": 1_000_000}.get((m.group(2) or "").lower(), 1)
    return int(num * mult)


def parse_rss(xml_text: str, region: str) -> list[dict]:
    root = ET.fromstring(xml_text)
    out = []
    for it in root.iter("item"):
        title = (it.findtext("title") or "").strip()
        if not title:
            continue
        label = it.findtext("ht:approx_traffic", namespaces=NS)
        pub = it.findtext("pubDate")
        news = [{"title": n.findtext("ht:news_item_title", namespaces=NS),
                 "url": n.findtext("ht:news_item_url", namespaces=NS),
                 "source": n.findtext("ht:news_item_source", namespaces=NS)}
                for n in it.findall("ht:news_item", NS)]
        try:
            ts = parsedate_to_datetime(pub).timestamp() if pub else None
        except (TypeError, ValueError):
            ts = None
        out.append({"term": title, "traffic": parse_traffic(label), "label": label, "region": region,
                    "published_at": ts, "news": news,
                    "url": "https://trends.google.com/trends/explore?" + urlencode({"geo": region, "q": title})})
    return out


class GoogleTrends:
    name = "Google Trends"

    def __init__(self, http: Http, ttl: float = 1800):
        self.http, self.ttl = http, ttl

    def daily(self, region: str) -> list[dict]:
        text = self.http.get(RSS, params={"geo": region}, ttl=self.ttl, as_text=True, source="Google Trends")
        return parse_rss(text, region)
