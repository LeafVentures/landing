"""Erzeugt Papier, Tinte, Risskanten und Pinselstrich der Gestaltung unter `src/shared/gestaltung/material/`.

Eigene, gerechnete Bilder ohne fremde Vorlage. Die drei Farben stehen auch in `src/app/globals.css` (`grund` je Untergrund); aendert sich eine, hier mitziehen.
Aufruf: python3 scripts/material.py (braucht numpy und Pillow)
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ZIEL = Path(__file__).parent.parent / "src/shared/gestaltung/material"
PAPIER = np.array([246, 246, 240])
TINTE = np.array([14, 84, 49])
WIESE = np.array([207, 227, 180])
zufall = np.random.default_rng(7)


def rauschen(hoehe, breite, laenge_y, laenge_x):
    """Kachelbares Rauschen, 0 bis 1. Die Laengen sind die Groesse der Flecken in Pixeln."""
    fy = np.fft.fftfreq(hoehe)[:, None] * laenge_y
    fx = np.fft.fftfreq(breite)[None, :] * laenge_x
    bild = np.fft.ifft2(np.fft.fft2(zufall.standard_normal((hoehe, breite))) * np.exp(-2 * (fy**2 + fx**2))).real
    rang = bild.ravel().argsort().argsort().reshape(bild.shape)
    return rang / rang.max()


def linie(laenge, *stufen):
    """Kachelbare Kurve aus mehreren Stufen (Laenge, Staerke), um 0."""
    return sum((rauschen(1, laenge, 0, weite)[0] - 0.5) * 2 * staerke for weite, staerke in stufen)


def speichern(name, farbe, deckung=None, halb=False, **optionen):
    ebenen = [np.clip(farbe, 0, 255)]
    if deckung is not None:
        ebenen.append(np.clip(deckung, 0, 1)[..., None] * 255)
    bild = Image.fromarray(np.concatenate(ebenen, axis=2).round().astype("uint8"))
    if halb:
        bild = bild.resize((bild.width // 2, bild.height // 2), Image.LANCZOS)
    bild.save(ZIEL / name, method=6, **optionen)
    print(name, (ZIEL / name).stat().st_size // 1024, "KB")


def recyclingpapier(name, grund, fasern):
    """Heller Bogen mit Fasern. Sie bleiben blass, denn darauf steht kleine Schrift."""
    n = 1024
    bild = Image.new("RGB", (n, n), tuple(int(wert) for wert in grund))
    stift = ImageDraw.Draw(bild)
    for _ in range(340):
        x, y = zufall.integers(0, n, 2)
        richtung, laenge = zufall.uniform(0, 2 * np.pi), zufall.uniform(3, 14)
        farbe = tuple(int(wert) for wert in fasern[zufall.integers(0, len(fasern))])
        for dx in (-n, 0, n):
            for dy in (-n, 0, n):
                von = (x + dx, y + dy)
                stift.line([von, (von[0] + np.cos(richtung) * laenge, von[1] + np.sin(richtung) * laenge)], fill=farbe)
    ton = (rauschen(n, n, 1.5, 1.5) - 0.5) * 5 + (rauschen(n, n, 5, 14) - 0.5) * 3
    speichern(name, np.asarray(bild).astype(float) + ton[..., None], quality=82)


def papier():
    recyclingpapier("papier.webp", PAPIER, np.array([[208, 214, 188], [196, 210, 184], [220, 212, 192], [226, 224, 210]]))


def wiese():
    recyclingpapier("wiese.webp", WIESE, np.array([[184, 209, 152], [190, 214, 160], [222, 237, 200], [230, 240, 212]]))


def tinte():
    n = 1024
    kratzer = Image.new("L", (n, n), 0)
    stift = ImageDraw.Draw(kratzer)
    for _ in range(60):
        x, y = zufall.integers(0, n, 2)
        laenge, neigung = zufall.integers(20, 190), zufall.normal(0, 0.16)
        for dx in (-n, 0, n):
            for dy in (-n, 0, n):
                stift.line([(x + dx, y + dy), (x + dx + laenge * neigung, y + dy + laenge)], fill=int(zufall.integers(60, 200)))
    abrieb = np.asarray(kratzer) / 255 * (rauschen(n, n, 7, 3) > 0.25)
    staub = np.clip((rauschen(n, n, 3, 2) - 0.985) * 60, 0, 1) * (rauschen(n, n, 120, 90) > 0.6)
    ton = abrieb * 30 + staub * 40 + (rauschen(n, n, 2, 2) - 0.5) * 5
    speichern("tinte.webp", TINTE + ton[..., None], quality=75)


def riss():
    """Unterkante eines Papierbogens. Liegt auf Tinte; gespiegelt ist es die Oberkante des naechsten Bogens."""
    breite, hoehe = 3200, 180
    y = np.arange(hoehe)[:, None]
    druck = 78 + linie(breite, (420, 30), (130, 16), (38, 7), (9, 2.5), (2, 1.2))
    faser = druck + 9 + np.abs(linie(breite, (170, 20), (46, 11))) + linie(breite, (6, 3), (1.5, 2.5))
    deckung = np.clip(faser - y, 0, 1)
    im_kern = np.clip(y - druck, 0, 1)
    schatten = np.exp(-np.clip(y - druck, 0, None) / 5) * im_kern
    ton = (rauschen(hoehe, breite, 1.5, 1.5) - 0.5) * 5 + im_kern * (9 + (rauschen(hoehe, breite, 5, 2) - 0.5) * 26) - schatten * 44
    speichern("riss.webp", PAPIER + ton[..., None], deckung, quality=72)


def abzug():
    """Maske: ringsum gerissener Bogen. Wird auf die Groesse des Inhalts gezogen."""
    n = 1200
    a = np.arange(n)
    kante = lambda: 11 + linie(n, (260, 5), (60, 3.5), (12, 1.8), (2, 1))
    oben, unten, links, rechts = kante(), kante(), kante(), kante()
    y, x = a[:, None], a[None, :]
    deckung = np.minimum.reduce([y - oben[None, :], n - y - unten[None, :], x - links[:, None], n - x - rechts[:, None]])
    speichern("abzug.webp", np.zeros((n, n, 3)), deckung, quality=40, alpha_quality=70)


def pinsel():
    """Trockener Pinselstrich in Tinte und in Papier. In der Mitte deckt er, dort steht die Schrift."""
    breite, hoehe = 2400, 480
    y, x = np.arange(hoehe)[:, None] / hoehe, np.arange(breite)[None, :] / breite
    borsten = 0.62 * rauschen(hoehe, breite, 2.6, 420) + 0.38 * rauschen(hoehe, breite, 1.6, 60)
    y = y + 0.03 * (x - 0.5) - 0.03 * np.sin(np.pi * x) + 0.02
    oben = 0.035 + linie(breite, (900, 0.035), (160, 0.01))[None, :]
    unten = 0.965 + linie(breite, (900, 0.035), (160, 0.01))[None, :]
    anfang = 0.022 + linie(hoehe, (70, 0.014), (14, 0.010), (3, 0.006))[:, None]
    ende = 0.982 + linie(hoehe, (90, 0.014), (18, 0.012), (3, 0.008))[:, None]
    rand = np.minimum(np.minimum(y - oben, unten - y) / 0.075, np.minimum((x - anfang) / 0.035, (ende - x) / 0.035))
    deckung = (np.clip(rand, -1, 1) * 0.95 + 0.06 - (1 - borsten) * 0.86) * 9
    trocken = np.clip((borsten - 0.5) * 2, -1, 1)
    for name, farbe, hub in (("pinsel-tinte.webp", TINTE, 15), ("pinsel-papier.webp", PAPIER, -13)):
        ton = np.broadcast_to((trocken * hub)[..., None], (hoehe, breite, 3))
        speichern(name, farbe + ton, deckung, halb=True, quality=60, alpha_quality=80)


for mache in (papier, wiese, tinte, riss, abzug, pinsel):
    mache()
