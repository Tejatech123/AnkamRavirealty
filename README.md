# Ankam Ravi Realty · Bhashyam Developers

Mobile-first website for booking site visits to Bhashyam villa plot ventures in Hyderabad:
Bhashyam Western County, Bhashyam Cyber County V and the new Kollur–Nandigama launch.
Every booking button opens WhatsApp chat with Ankam Ravi (+91 99080 74309) with the message pre-filled.

## Files
- `index.html` – the site (open directly or host on GitHub Pages / Netlify / Vercel)
- `img/` – venture photos, layouts and brochure pages
- `src/index.template.html` – source to edit
- `build.py` – rebuilds `index.html` and a single-file `ankam-ravi-realty-prototype.html` with images inlined

## Editing
Venture details (prices, availability, amenities), the WhatsApp number and sold-out ventures are in the
`CONFIG` block at the top of the `<script>` in `src/index.template.html`. After editing run:

```bash
python3 build.py
```
