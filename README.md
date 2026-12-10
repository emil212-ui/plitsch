# Plitsch

Ein Routinen-Begleiter im Schnabeltier-Stil: Ei ausbrüten, Tier wählen und benennen, ein paar Fragen beantworten, dann führt das Tier Schritt für Schritt durch Morgen, Tag und Abend. Eine Werkzeugkiste begleitet durch schwierige Momente: Handy, Aufstehen, Fokus, Streit, Impulse und Überforderung. Fachliche Grundlagen stehen in [KONZEPT.md](KONZEPT.md).

**Grundsätze**
- Das Tier wird nie traurig oder enttäuscht. Es gibt keine Serie, die verloren geht, und nichts zu kaufen.
- Pause und Impulswelle sind von überall mit einem Tipp erreichbar.
- Anklopfen statt Sperren: Vor Apps, in denen man hängen bleibt, kommt eine kurze Atempause mit freier Wahl.
- Alle Daten bleiben auf dem Gerät (localStorage). Kein Konto, kein Server.

## Aufbau

| Datei | Zweck |
|---|---|
| `index.html` | Die ganze App (HTML, CSS, JavaScript in einer Datei) |
| `manifest.webmanifest` | Name, Farben und Icons für „Zum Home-Bildschirm“ |
| `sw.js` | Service Worker: App startet auch offline |
| `icons/` | App-Icons |
| `assets/` | Avatare (mit ElevenLabs erzeugt): je Tier 3 Farben × 3 Posen (ruhig, freudig, schlafend) |
| `KONZEPT.md` | Gestaltungsregeln, Werkzeuge und Quellen |

## Online stellen (Vercel, kostenlos)

1. Auf vercel.com mit dem GitHub-Konto anmelden.
2. „Add New…“, dann „Project“, das Repo `plitsch` importieren.
3. Framework: „Other“, keine Build-Einstellungen nötig, „Deploy“.
4. Jeder Push auf `main` geht automatisch live.

## Auf dem iPhone installieren

1. Die Vercel-Adresse in Safari öffnen.
2. Teilen, dann „Zum Home-Bildschirm“.
3. Plitsch ab jetzt über das Icon öffnen.

## Sprungadressen (für Kurzbefehle)

| Adresse | Öffnet |
|---|---|
| `…/#klopf-Instagram` | Atempause vor Instagram (App-Name beliebig) |
| `…/#bett` | Startrampe aus dem Bett (auch `#wach`) |
| `…/#impuls`, `#streit`, `#fokus`, `#handy`, `#atmen` | Das jeweilige Werkzeug |
| `…/#pause` | Pause-Bereich |

Hinweis: Ein Kurzbefehl mit „URL öffnen“ öffnet Safari, nicht die Home-Bildschirm-App. Safari und Home-Bildschirm-App haben getrennte Speicher. Die Atempause funktioniert deshalb auch ohne eingerichteten Begleiter.

## Nächste Schritte

- Push-Erinnerungen zu den Routinen-Zeiten (braucht eine kleine zeitgesteuerte Server-Funktion)
- Kurzbefehle-Anbindung auf dem echten iPhone testen
- Schublade und Fokus-Ende als Push-Nachricht melden
