# NeuroMAP

NeuroModulation and Applied Physiology Labs is a static research site for five investigator labs, six research groups and five collaborative teams. It includes 18 profiles, a searchable selection of publications, tools and datasets, and a gallery of logo options.

## Public website

[Visit NeuroMAP](https://pnhadar.github.io/NeuroMAP/) or [browse the logo gallery](https://pnhadar.github.io/NeuroMAP/#identities). GitHub Pages serves the root of the `main` branch. Each design and background choice has a shareable URL.

## Local preview

Open `index.html` in a browser or run the following from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [the homepage](http://127.0.0.1:8000/), [research](http://127.0.0.1:8000/#research), [labs](http://127.0.0.1:8000/#labs), [publications](http://127.0.0.1:8000/#publications) or [logo gallery](http://127.0.0.1:8000/#identities). Command K or Control K opens site search. A static server needs no special route configuration. Fonts, illustrations, portraits and icons are local. The contact link opens the visitor’s email application.

## Content

- `data/people.js` lists the roster, research interests and portraits. Research interests do not establish formal lab appointments.
- `data/research.js` connects the six groups and five teams to scientists and selected papers by PubMed ID.
- `data/pubs-*.js` hold article titles, journal names, identifiers, issue years and topic tags. Investigator tags reflect named authorship, including work done before a current appointment. Two papers without a listed investigator are labeled as background reading.
- `data/bibliography.js` contains the full author lists and journal metadata for citation copying and RIS export. Search includes coauthors. The RIS export uses the current selection. Each entry links to the publisher and PubMed.
- `assets/logos/` contains all eight logo families with transparent SVGs for use on light and dark backgrounds. Atlas Arrowhead is the official mark. Signal and Cortex remain available as alternatives. Facets adapts the supplied polygonal emblems. Bearing, Atlas and Route explore directional, topographic and folded map motifs. [Facets Arrowhead](https://pnhadar.github.io/NeuroMAP/#identities?design=facets-arrowhead) and [Atlas Arrowhead](https://pnhadar.github.io/NeuroMAP/#identities?design=atlas-arrowhead) use the pointer from Bearing. Each family includes the symbol, the parent logo and 16 lab, research group and team combinations.
- `app.js` renders pages, search, contact links, filters and downloads. `style.css` sets typography and responsive layouts.

## Verification and offline packaging

These optional tools use the Node.js and Python 3 standard libraries.

```sh
node scripts/check.cjs
python3 scripts/standalone.py
```

The checks render page templates, check internal references and logo availability, check the citation data and RIS records, and check portrait files for embedded EXIF or XMP metadata. The packaging script writes a self-contained `NeuroMAP.html` with the current assets and data.

## Editorial notes

The lab directories are the source for the roster and lab structure. Check roles, contact details, affiliations and permissions when updating the directory or institutional marks. The scientific illustrations are conceptual artwork. They do not depict participant recordings or a specific clinical device.

Contacts and resources reference the [Cash Lab directory](https://cashlab.mgh.harvard.edu/contact/), [Harvard faculty page](https://ogephd.hms.harvard.edu/people/sydney-cash), [trainee information](https://cashlab.mgh.harvard.edu/opportunities-for-students-and-trainees/), [data and code index](https://cashlab.mgh.harvard.edu/data-and-code/), [MGB fellowship faculty](https://research.massgeneralbrigham.org/en/education-and-training/graduate-medical-education/neurology/mgb-epilepsy-fellowship) and [Peter Hadar’s CNTR profile](https://www.cntr.mgh.harvard.edu/our-team/peter-hadar,-md,-ms).

DM Sans and Newsreader use the SIL Open Font License. The Lucide license and font licenses are included in `assets/`. Institutional logos and supplied photography remain the property of their respective owners.
