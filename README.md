# neyzence.com

Intro site of NeyzenCe. Plain files, no build step; Netlify serves them as they
are. The web app itself is at app.neyzence.com and lives in the NeyzenCe
repository (`docs/WEB_LAUNCH_RUNBOOK.md` there describes publishing both).

- `index.html` Turkish home page, `en/index.html` English. Change both.
- `privacy.html`, `terms.html` legal texts (English).
- `ney-nasil-calinir/`, `ney-bakimi/`, `ney-dinle/`, `neyzen-nedir/`,
  `cemil-basturk/`, `yazilar/`, `en/how-to-play-the-ney/`, `en/ney-care/` and
  `sitemap.xml` are written by `tools/site_pages/build.py` in the NeyzenCe
  repository. Change them there, not here.
- `assets/css/sahne.css`, `assets/js/sahne.js` used by every page.
- `app-ads.txt` belongs to AdMob; do not remove it.
- `styles.css`, `script.js`, the Poppins fonts and the older pictures belong to
  the previous design and are no longer used.

Links into the web app: `https://app.neyzence.com/` starts with the level
choice, `?giris` opens the sign-in form, `lang=tr` sets the language for people
who have not chosen one.

Pictures and fonts are cached for a year: give a changed file a new name.

To try the site together with the app, run `tools/web_prototype/serve.py` in the
NeyzenCe repository and open http://localhost:8792.
