# Alveero — website preview (static)
Open `index.html` directly, or serve: `python3 -m http.server 8765` in this folder.
Pages: index.html, partitions.html, showers.html, slyde.html, windows.html
- Photos: Alveero photos by name (kitchen, study, darkshower, officedoor, archdoor, lilac, wardrobe, beige, conference, travertine, whitewc, founder) → drop in /workspace/alveero-photos/ and run `tools/add-photos.sh` (makes assets/img/<name>.jpg). They automatically override the Pinterest stand-ins (assets/img/web/pin-XX.jpg, reference only, see CREDITS.md). Slot mapping: `js/images.js`.
- Edit copy/specs: `tools/gen.py` (regenerates all pages) or edit the HTML directly.
- Screenshots: `python3 tools/shoot.py` → screens/ (uses ?static to disable motion).
- Placeholders: ALVEERO text wordmark, contact details, founder portrait, gallery captions, all photos, Glass/Finish/Max size = "On request".
- Font: Geist (self-hosted, SIL OFL). Design can be rebuilt 1:1 in Framer (sections map to Framer stacks; nav = fixed bottom pill).
