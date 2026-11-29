"""Notifications Windows (toasts) sans dépendance : PowerShell + API WinRT intégrées à Windows 10/11.

Le raccourci du menu Démarrer porte l'identifiant APP_ID (installateur), ce qui fait
apparaître « Clipper » et son icône dans la notification. En développement, l'identifiant
de PowerShell est utilisé.
"""
from __future__ import annotations

import base64
import logging
import subprocess
import sys
from xml.sax.saxutils import escape

log = logging.getLogger("clipper.notify")

APP_ID = "Clipper.Desktop"
POWERSHELL_ID = "{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe"


def toast_xml(title: str, body: str, url: str | None = None) -> str:
    launch = f' activationType="protocol" launch="{escape(url, {chr(34): "&quot;"})}"' if url else ""
    return (f'<toast{launch}><visual><binding template="ToastGeneric">'
            f"<text>{escape(title)}</text><text>{escape(body)}</text></binding></visual></toast>")


def powershell_script(xml: str, app_id: str) -> str:
    b64 = base64.b64encode(xml.encode("utf-8")).decode()
    return (
        "[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null;"
        "[Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] | Out-Null;"
        f"$x = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('{b64}'));"
        "$d = New-Object Windows.Data.Xml.Dom.XmlDocument; $d.LoadXml($x);"
        "$t = [Windows.UI.Notifications.ToastNotification]::new($d);"
        f"[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('{app_id}').Show($t)")


def notify(title: str, body: str, url: str | None = None, installed: bool = False) -> bool:
    """Affiche une notification Windows. Renvoie False (sans erreur) hors Windows ou en cas d'échec."""
    if sys.platform != "win32":
        log.info("Notification : %s — %s", title, body)
        return False
    script = powershell_script(toast_xml(title, body, url), APP_ID if installed else POWERSHELL_ID)
    try:
        subprocess.Popen(["powershell.exe", "-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", script],
                         creationflags=0x08000000, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return True
    except OSError as exc:
        log.warning("Notification impossible : %s", exc)
        return False
