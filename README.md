# Juwelengarten 1.0

Eine kostenlose Diamond-Painting-Web-App mit 100 spielbaren Motiven, Favoriten, Weitermalen, fertigen Kunstwerken und optionaler lokaler Spielstandsicherung. Es ist keine Anmeldung, kein Konto und kein Server für persönliche Spielstände erforderlich. Der Spielstand befindet sich ausschließlich im jeweiligen Browser oder App-WebView; der JSON-Export/-Import funktioniert lokal.

## Start

GitHub Pages: `index.html`. Alle Laufzeitdateien und Bildressourcen werden aus diesem Repository geladen. Manifest und Startadresse sind relativ, damit die App als Web-App zum Startbildschirm hinzugefügt werden kann.

## Bildrechte

54 Motive sind eigene KI-generierte Originalbilder. Die 46 frei lizenzierten Bilder sind jeweils mit Originaltitel, Urheber, Quelle, Lizenz-URL und Bearbeitungsvermerk in der App sowie in der entsprechenden Datei unter `licensed-<motiv>.json` ausgezeichnet. Jede dieser JSON-Dateien ist zugleich der separierbare Farb-/Symbolraster-Nachweis. Die zugehörigen Bilddateien wurden quadratisch zugeschnitten und die Raster farbquantisiert. Abgeleitete Bilddatei und Raster stehen unter der jeweils einzeln dokumentierten Lizenz (CC0, Public Domain Mark, CC BY oder CC BY-SA). Die Bildlizenzen gelten jeweils nur für das betreffende Bild und seine Bildderivate; nicht für die App-Software oder andere Motive. Externe Quellenlinks öffnen nur bei Nutzeraktion.

Das Spiel sendet keine Spielstände oder Favoriten an einen Dienst.
