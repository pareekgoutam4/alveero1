/* LEGACY — no longer loaded. Images are now resolved at build time: see tools/content.py (IMAGES) and data/products.json. */
/* ===== Alveero image map — the one place to swap photos =====
   Each slot lists candidates in order; the first that loads wins.
   - A bare name (e.g. "archdoor") = Alveero's own photo, tried as
       1) assets/img/<name>.jpg   (web copy made by tools/add-photos.sh — use for the zip/hosting)
       2) ../alveero-photos/<name>.png  (raw drop folder /workspace/alveero-photos/, when opened from file)
     Names: kitchen, study, darkshower, officedoor, archdoor, lilac, wardrobe, beige, conference, travertine, whitewc, founder
   - A path (e.g. "assets/img/web/pin-18.jpg") = Pinterest look-alike stand-in (reference only,
     not licensed for commercial use — replace before going live). See assets/img/web/CREDITS.md.
   Nothing loads → champagne-frame placeholder with a small "(Image · slot)" label. */
window.ALV_PHOTO_DIRS = ["assets/img/{n}.jpg", "../alveero-photos/{n}.png"];
var W = function (n) { return "assets/img/web/pin-" + n + ".jpg"; };
window.ALV_IMAGES = {
  hero:            ["archdoor", W("18")],
  about_a:         ["study", W("01")],
  about_b:         ["kitchen", W("21")],
  col_partitions:  ["conference", W("02")],
  col_showers:     ["lilac", W("12")],
  col_slyde:       ["wardrobe", W("06")],
  col_windows:     ["kitchen", W("19")],
  band:            ["darkshower", W("13")],
  space_1:         ["study", W("20")],
  space_2:         ["darkshower", W("03")],
  space_3:         ["beige", W("09")],
  space_4:         ["officedoor", W("22")],
  space_5:         ["whitewc", W("14")],
  space_6:         ["conference", W("25")],
  why_a:           ["travertine", W("23")],
  why_b:           ["darkshower", W("17")],
  founder:         ["founder"],            /* founder portrait: drop founder.png/jpg */
  cta_bg:          ["travertine", W("24")],
  cta_inset:       ["beige", W("15")],
  hero_partitions: ["study", W("02")],
  hero_showers:    ["lilac", W("14")],
  hero_slyde:      ["wardrobe", W("25")],
  hero_windows:    ["kitchen", W("22")],
  vanta:  ["study", W("04")],      glyde: ["wardrobe", W("02")],  telos: ["conference", W("03")],
  doma:   ["officedoor", W("08")], flexx: ["archdoor", W("06")],
  aquora: ["beige", W("13")],      arka:  ["travertine", W("12")],
  slyde:  ["wardrobe", W("06")]
};
