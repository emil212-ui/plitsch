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
| `sw.js` | Service Worker: App startet auch offline, zeigt Push-Erinnerungen |
| `api/` | Vercel-Funktionen für Push-Erinnerungen (QStash plant, Web Push sendet) |
| `icons/` | App-Icons |
| `assets/` | Mit ElevenLabs erzeugt: Avatare (4 Tiere × 3 Farben × 5 Posen: ruhig, blinzeln, winken, freudig, schlafend) und `bg/` mit dem Ufer zu vier Tageszeiten |
| `KONZEPT.md` | Gestaltungsregeln, Werkzeuge und Quellen |

## Online stellen (Vercel, kostenlos)

1. Auf vercel.com mit dem GitHub-Konto anmelden.
2. „Add New…“, dann „Project“, das Repo `plitsch` importieren.
3. Framework: „Other“, keine Build-Einstellungen nötig, „Deploy“.
4. Jeder Push auf `main` geht automatisch live.

## Push-Erinnerungen einrichten (einmalig)

Erinnerungen laufen über zwei kostenlose Dienste: **Upstash QStash** plant sie zur richtigen Uhrzeit, die Funktion `api/send` schickt sie als Web-Push aufs Handy. Es gibt keine Datenbank: Das Abo des Handys reist in der geplanten Nachricht mit.

1. In Vercel im Projekt `plitsch` auf **Storage** (oder **Integrations / Marketplace**), **Upstash** wählen, dann **QStash** anlegen und mit dem Projekt verbinden. Das setzt `QSTASH_TOKEN`, `QSTASH_URL`, `QSTASH_CURRENT_SIGNING_KEY` und `QSTASH_NEXT_SIGNING_KEY`.
2. Unter **Settings → Environment Variables** die drei Werte aus der Schlüssel-Datei eintragen: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (`mailto:` plus deine Mail). Den privaten Schlüssel nie ins Repo legen.
3. **Deployments → Redeploy**, damit die Werte greifen.
4. Auf dem iPhone Plitsch vom Home-Bildschirm öffnen, **Routinen → Erinnerungen an**, Mitteilungen erlauben, **Test in 10 Sek.** tippen.

Was erinnert wird: morgens (Startrampe), mittags (Check-in), abends (Runterfahren), wenn die Schublade wieder aufgeht und wenn Fokus oder Handy-Timer vorbei sind. Alles einzeln abschaltbar.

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

- Kurzbefehle-Anbindung auf dem echten iPhone testen
- Mehr Posen (z. B. lesen, schwimmen) für noch lebendigere Szenen
