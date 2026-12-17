# NeuroMAP

NeuroModulation and Applied Physiology Labs is a static research site for five investigator labs, six research groups and five collaborative teams. It includes 18 profiles, a searchable selection of publications, tools and datasets, and a gallery of logo options.

## Website moved

[Visit NeuroMAP](https://center-for-neurotechnology.github.io/NeuroMAP/) or [browse the logo gallery](https://center-for-neurotechnology.github.io/NeuroMAP/#identities).

The [original address](https://pnhadar.github.io/NeuroMAP/) forwards visitors to the Center’s site, preserving the page, search filters and selected logo design. The files here are a historical snapshot and support the original asset links. For website updates, lab editors should use the Center’s NeuroMAP repository and its editing guide.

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
- `assets/logos/` contains all nine logo families with transparent SVGs for use on light and dark backgrounds. Atlas Arrowhead is the official mark. Signal and Cortex remain available as alternatives. Facets adapts the supplied polygonal emblems. Bearing, Atlas and Route explore directional, topographic and folded map motifs. [Facets Arrowhead](https://center-for-neurotechnology.github.io/NeuroMAP/#identities?design=facets-arrowhead) and [Atlas Arrowhead](https://center-for-neurotechnology.github.io/NeuroMAP/#identities?design=atlas-arrowhead) use the pointer from Bearing. Each family includes the symbol, the parent logo and 16 lab, research group and team combinations.
- `app.js` renders pages, search, contact links, filters and downloads. `style.css` sets typography and responsive layouts.

## Atlas Arrowhead lab colors

The homepage, lab directory and related lab links use the compact symbols. Each investigator page uses the full wordmark. The main NeuroMAP arrow stays green. Lab logos use the same blue contours and wordmark, with a distinct arrow for each investigator. Use the [dark background files](assets/logos/atlas-arrowhead/on-dark) or the [light background files](assets/logos/atlas-arrowhead/on-light).

| Lab | Arrow | On dark | On light |
| --- | --- | --- | --- |
| Cash | Gold | `#ffcf4a` | `#ad7000` |
| Paulk | Coral | `#ff775c` | `#d7442b` |
| Salami | Rose | `#ff70b9` | `#c82677` |
| Zelmann | Violet | `#af88ff` | `#7245d7` |
| Hadar | Deep ocean blue | `#388cff` | `#003b82` |

## Atlas Arrowhead Custom

[Atlas Arrowhead Custom](https://center-for-neurotechnology.github.io/NeuroMAP/#identities?design=atlas-arrowhead-custom) pairs the contour map and Bearing pointer with a research motif. Each lab keeps its own arrow color. The six research groups use a stimulation bolt, an EEG trace, a cluster of cells, a crescent moon, a network of nodes and a microchip. The custom designs are available in the logo gallery. The site header and lab pages use the original Atlas Arrowhead family.

Run `node scripts/custom-logos.cjs` after changing the official lab artwork or the custom motifs. This rebuilds the compact symbols and custom gallery files using the existing vector contours, colors and lettering.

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
