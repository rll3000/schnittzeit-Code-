# Schnittzeit

Ein kleiner Offline-Timecode-Rechner für den Schnitt. Zwei Timecodes rein, eine Dauer raus.

**Start:** `index.html` herunterladen und im Browser öffnen. Keine Installation, kein Server, kein Upload.

- IN und OUT als `HH:MM:SS:FF` eingeben, Bildrate wählen, **Berechnen** klicken.
- Standardmäßig ist OUT exklusiv. **OUT-Frame mitzählen** schaltet auf inklusiv.
- Unterstützt 23,976 (24er-NDF), 24, 25, 30, 50 und 60 fps. Kein Drop-Frame, keine Überläufe über Mitternacht.

Beispiel: `10:00:00:00` bis `10:00:01:05` mit 25 fps sind **30 Frames** oder `00:00:01:05`.

## Tests

`node --test test.cjs` prüft Framegrenzen, NDF, Ein-/Ausschluss des OUT-Frames und ungültige Eingaben. Keine Abhängigkeiten.
