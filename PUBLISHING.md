# Publishing AJA Farm

Read this **before** anything is printed. The printed brochure carries a QR
code, and a QR code is a promise that a web address will still work later.

---

## Who owns it

| Thing | Who |
| --- | --- |
| GitHub account and repository | the tutor |
| Commits and their authorship | the tutor |
| Credit for the work | Alison, Josie and Amilia, in the page content and on the printed brochure |

The students are named on the site, not in the commit log. A public repository
keeps its history forever, and nobody needs a twelve-year-old's name attached
to a public identity to be credited for a school project.

The telephone number `0407 809 664` is published deliberately, in the page and
therefore in the repository history. That was an explicit decision, not an
oversight.

---

## The URL is frozen before the QR code exists

Do these in this order. Never the other way around.

1. Create the repository. **Name it `aja-farm`** — a short name keeps the URL
   short, and a short URL makes a smaller, more reliable QR code.
2. Enable GitHub Pages on the default branch.
3. Confirm the final URL: `https://<account>.github.io/aja-farm/`
4. **Only now** generate the QR code from that URL.
5. Print the brochure.

### The one thing that breaks everything

The address is `https://<account>.github.io/aja-farm/`. The permanent part is
**the account name**, not the repository. If the account is ever renamed,
GitHub changes every Pages address that account owns — silently invalidating
every brochure already printed.

> Do not rename the GitHub account after the brochures are printed.
>
> Renaming the repository also breaks it. A custom domain is the only real
> insurance, and it is deliberately not part of this project.

---

## The QR code

The code is already in place, on the brochure cover and at the top of the page:
`assets/qr.svg`, pointing at `https://fivejjs.github.io/aja-farm/`.

- 29 modules plus a four-module quiet zone, filled dark modules on white.
- Printed at 24 mm square, which is about 0.6 mm per module.
- Verified by decoding the rendered page, and by decoding a 200 dpi raster of
  the printed sheet: both return the exact address.

If the address ever changes, regenerate the file rather than hand-editing it.
Keep the modules **filled** (a stroked path, the kind some generators emit with
`stroke=` on the module path, fuzzes at small sizes) and keep the quiet zone.
Then prove it before printing:

```bash
python3 -m pip install --target /tmp/pylibs zxing-cpp pillow
PYTHONPATH=/tmp/pylibs python3 -c "import zxingcpp; from PIL import Image; print([r.text for r in zxingcpp.read_barcodes(Image.open('sheet.png'))])"
```

Rules for the code itself, because small mistakes make it unreadable:

* at least **20 × 20 mm** on paper
* dark modules on a **white** background — never on the cream paper, never inverted
* a **four-module quiet zone** — no drawing, tape or text inside it
* **no logo** in the middle, no rotation, no fractional scaling
* print the plain URL next to it for anyone who cannot scan

---

## Print checklist

Print **one sheet** first and look at it before committing to a run.

- [ ] Paper **A4, landscape**; margins **None**
- [ ] **Background graphics ON** — otherwise the cream paper, the tape and the
      coloured bars vanish and the design looks broken
- [ ] One sheet only, three panels, nothing spilled onto a second page
- [ ] Text is not clipped at any panel edge
- [ ] Scan the QR with an **old phone** at reading distance, on paper, not on screen
- [ ] The plain URL under the QR matches the live address

The site already tells the reader to switch background graphics on, next to the
print button. It cannot do it for them; every browser hides that setting.

---

## Publishing a change

1. Edit the file (see `README.md` for which file holds what).
2. Open `index.html` locally and check the change.
3. Commit and push to the default branch.
4. GitHub Pages serves the new version within about a minute.

If the change touches the brochure panels, print one test sheet again.

---

## What is deliberately not here

No analytics, no cookies, no tracking pixels, no contact forms, no comments.
Nothing on this site collects anything from a visitor. Keep it that way — the
audience is children, and the site needs no data to do its job.
