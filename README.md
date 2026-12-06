# AJA Farm

A school project by Alison, Josie and Amilia: a plan for a barley farm on the
Lachlan River at Booligal, New South Wales.

The project is **one page**. The same page prints as a three-panel brochure.
There is no build step, no framework, and nothing to install.

---

## Look at it on your own computer

Double-click `index.html`. That's it — it works from the file system.

If you want the proper web address behaviour (and to test what GitHub Pages
will do), start a tiny local server from this folder:

```bash
python3 -m http.server 8000
```

then open `http://localhost:8000/`.

---

## Where everything lives

| File | What you change there |
| --- | --- |
| `index.html` | The words. Every section of the story is here, in order. |
| `js/data.js` | The money, and **who narrates what**. Start here for numbers. |
| `css/site.css` | How the page looks: colours, paper, tape, type sizes. |
| `css/print.css` | How the printed brochure lays out. |
| `js/site.js` | Builds the money table and puts the right mascot in the right place. |
| `assets/mascots/` | The nine mascot poses, cut out of the two generated sheets. |
| `assets/photos/` | Five images: the three photographs of the original paper work, one harvester in a barley crop, and one illustrated diagram of the irrigation system. |
| `assets/doodles/` | The little drawings: sparkle, leaf, droplet, flower, wheat, arrow, wave. |
| `assets/fonts/` | Caveat (the handwriting), SIL Open Font License. |
| `raw/source/` | The untouched originals: the three photographs and the two generated mascot sheets. Not used by the page — kept so the slices can be re-cut. |
| `research/aja-farm-facts.md` | **Every outside number on the page, with its source link and the years it covers.** Read this before changing a fact. |
| `research/centre-pivot-irrigation-evidence.md` | The evidence behind the pivot cards and the barley comparison: efficiency, losses on clay, capital and running costs, water-use benchmarks, salt thresholds, and the facts we could **not** verify. Same rules as the facts file. |
| `PUBLISHING.md` | How to put it on the web and print the brochure. Read before printing. |

### The three farmers and their mascots

The students decided who is who. It lives in one place, in `js/data.js`:

```js
mascots: {
  alison: "narr-bow",    // bow   → Alison
  josie:  "narr-hat",    // hat   → Josie
  amilia: "narr-leaf"    // leaf  → Amilia
}
```

Change a value and every place that mascot appears changes with it. The
sections themselves keep their owner: irrigation always belongs to Alison,
crop and soil to Josie, harvest and machines to Amilia. Only the picture moves.

### Mascot poses have jobs, not just looks

| Pose | Job |
| --- | --- |
| `hello` | greeting, top of the page |
| `narr-bow` / `narr-hat` / `narr-leaf` | the three narrators |
| `seedling` | growth, soil and compost |
| `peek` | the photo gallery |
| `pair` | "the three of us", contact |
| `sign` | the statistics / money header |
| `frame-barley` | the crop illustration |

---

## The money adds itself up

Every total in the statement is **calculated** from the quantity and the unit
price of each line. Nothing is typed twice. If you change a price:

1. edit `js/data.js`
2. reload the page
3. the group subtotals, the yearly totals and the profit all follow

Two lines carry a `fixed:` note (forestry mulch, compost bin). Those are the
lines that were miscalculated on the printed statement, and the `†` marker on
the page points at them. The full explanation lives in the **What we learned**
section of `index.html`.

If JavaScript is off, the prose still reads; only the money table needs it, and
the page says so.

---

## House rules

These are the rules that keep the site from quietly breaking.

1. **Relative paths only.** `assets/mascots/hello.webp`, never
   `/assets/mascots/hello.webp`. GitHub Pages serves this from a subfolder.
2. **Match the filename case exactly.** `Hello.webp` and `hello.webp` are the
   same file on Windows, different files on the server.
3. **No text inside images.** Names, phone numbers, prices and taglines are
   HTML text so they can be corrected, selected, translated and read aloud.
   The one exception is the "AJA FARM" sign in the `sign` mascot, which is a
   brand mark, not data.
4. **Keep the page under ~1.5 MB.** Today it is about 430 KB. If a new image
   pushes it over, make it smaller before you ship it.
5. **No `fetch()` for local files.** It fails when someone opens the page by
   double-clicking it. Data lives in a plain script instead.
6. **Body text stays 17px or larger** in a plain sans face; the handwriting
   font is for headings and labels at 24px or larger.
7. **Every section declares its print fate** with `data-panel`:
   `cover`, `inside`, `back` or `skip`, inside the matching `.panel` wrapper.
   New content defaults to `skip` so the brochure cannot grow by accident.
8. **Every outside fact carries a source.** If a claim about Booligal, barley,
   water, climate or price is on the page, its link and the years it covers are
   in `research/aja-farm-facts.md`. A fact with no source does not go on the
   page; the file has a "facts we could not verify" list for the ones that did
   not make it.

---

## Printing the brochure

Open the page and press **Print our brochure** (or Ctrl/Cmd+P).

* Paper: **A4, landscape**
* Margins: **None**
* **Background graphics: ON.** Without it the paper, tape and colour bars
  disappear — this is the single most common way the print comes out wrong.
* The result is one sheet, three panels: cover and farmers / land, crop and
  irrigation / what we learned and contact.

Sections marked `data-panel="skip"` (money, sustainability, harvest, gallery)
are deliberately left off the paper. The brochure is an excerpt, not the site.

---

## Review and corrections

The **What we learned** card is the place where a correction is explained
instead of being quietly rewritten into the students' sentences.

* The tutor checks it before publishing.
* The card ends with a review line: `Checked with our tutor · last reviewed 2026`.
  Update the year when it is re-checked.
* If a number changes, the site recalculates. The research notes are the
  exception: a change in the world (a new price, a new water allocation) means
  editing `research/aja-farm-facts.md` and then the sentence that quotes it —
  never the sentence alone.
* If a *claim* changes, correct the sentence and, if it is a correction of the
  original work, say so on the card.

---

## Publishing

See `PUBLISHING.md`. Short version: the URL is frozen before the QR code is
made, and the account name matters more than the repository name.
