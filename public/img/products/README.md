# Product images — where they go

Drop the photos here, named after the product slug. Restart `npm run dev` (or rebuild) after adding files — Next picks them up automatically.
(or just refresh if the file name already matches — pages only need a rebuild to pick up new files).
Accepted: .jpg .jpeg .png .webp (any size; images are shown whole, never cropped).

| Product | Main image | Profile drawing (optional) |
|---|---|---|
| Aero (ALV-8) | aero.jpg | aero-profile.jpg |
| Aayam (ALV-1) | aayam.jpg | aayam-profile.jpg |
| Veyra (ALV-14) | veyra.jpg | veyra-profile.jpg |
| Vyka (ALV-17) | vyka.jpg | vyka-profile.jpg |
| Axis (ALV-20) | axis.jpg | axis-profile.jpg |
| Aaroh (ALV-23) | aaroh.jpg | aaroh-profile.jpg |
| Vyom (ALV-26) | vyom.jpg | vyom-profile.jpg |
| Mira (ALV-29) | mira.jpg | mira-profile.jpg |
| Vanta | vanta.jpg | vanta-profile.jpg |
| Doma | doma.jpg | doma-profile.jpg |
| Glyde | glyde.jpg | glyde-profile.jpg |
| Slyde | slyde.jpg | slyde-profile.jpg |
| Telos | telos.jpg | telos-profile.jpg |
| Flex | flex.jpg | flex-profile.jpg |
| Aquora | aquora.jpg | aquora-profile.jpg |
| Arka | arka.jpg | arka-profile.jpg |

Category cards / Railings / Doors: `../categories/` — `<category-slug>.jpg` (card), `railings-1.jpg`, `railings-2.jpg`, `doors-1.jpg`, `doors-2.jpg` (full-page images).
Home page photos: names in `src/lib/content.ts` (IMAGES); drop the file in `public/img/` and the empty "Put image here" box is replaced automatically.
The mapping product -> file lives in `data/products.json` (field `images`).
