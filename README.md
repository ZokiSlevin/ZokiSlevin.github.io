# Zoran Maćešić — osobni portfolio

Moderna statična portfolio stranica na hrvatskom, s tamnoplavom i svijetlom temom, spremna za **GitHub Pages**.

## Što je uključeno

- Tri stvarne snimke javnih stranica koje si dostavio: **Mamoma**, **Audatex Hrvatska** i **Mobile Ekspert**, s poveznicama na projekte.
- **MEVA** kao ilustrativni, anonimizirani prikaz desktop sustava bez stvarnih poslovnih podataka (nije screenshot aplikacije).
- Kratka sekcija **Moja uloga** kod svakog projekta, uz općenite formulacije koje treba potvrditi u skladu s vlastitim doprinosom.
- Tamnoplava / svijetla tema, plavi ZM logo, responzivnost, filtriranje projekata i mobilni izbornik.
- Kontakt **bez obrasca**: `zmacesic@gmail.com` (`mailto:`) i [LinkedIn profil](https://www.linkedin.com/in/zoran-ma%C4%87e%C5%A1i%C4%87-67a82b35/).
- SEO naslov, opis, Open Graph / Twitter slika, opisne alt oznake i automatski canonical URL, `og:url`, apsolutni `og:image` te `sitemap.xml` kod objave putem GitHub Actions.

## Objavljivanje na GitHub Pages (preporučeno)

1. Raspakiraj ZIP. U repozitorij na GitHubu prenesi **sadržaj** mape `zoran-portfolio`, ne mapu kao dodatni poddirektorij. U korijenu repozitorija trebaju biti `index.html`, `assets/`, `README.md`, `.nojekyll` i **`.github/workflows/deploy.yml`** te `.github/scripts/prepare_seo.py`.
2. Postavi repozitorij na **Public** i glavni branch na `main`.
3. Otvori **Settings → Pages → Build and deployment → Source** i odaberi **GitHub Actions** (NE „Deploy from a branch”).
4. Ako si već prenio datoteke, workflow se obično pokrene na push/commit u `main`. Ako nije, otvori karticu **Actions → Objavi portfolio na GitHub Pages → Run workflow**.
5. Kada workflow uspije, otvori adresu koju prikazuje GitHub Pages (obično `https://KORISNICKO-IME.github.io/portfolio/`).

GitHub Actions automatski saznaje vlasnika i naziv repozitorija, postavlja puni URL naslovnice u `canonical` i `og:url`, puni URL `og-cover.png` u `og:image` i `twitter:image` te izrađuje `sitemap.xml`. **Ne moraš ručno upisivati svoje GitHub korisničko ime.**

Ako kasnije koristiš vlastitu domenu: u GitHubu pod **Settings → Secrets and variables → Actions → Variables** dodaj varijablu `PUBLIC_SITE_URL` s punom HTTPS adresom svoje stranice (npr. `https://mojadomena.hr/`) i ponovno pokreni workflow. Domenu zasebno podesi u Settings → Pages.

**Ako već imaš prethodnu verziju repozitorija:** zamijeni postojeći `index.html`, cijeli direktorij `assets`, te dodaj `.github/` (i ažurirani README). Zatim u Pages promijeni Source na GitHub Actions.

## Lokalni pregled

Dvostruko klikni `index.html` na računalu. Sve radi bez Node.js-a, WordPressa, baze ili plaćenog hostinga. SEO metapodaci s punom javnom adresom i sitemap nastaju tek u GitHub Actions koraku objave, jer prije toga javna URL adresa nije poznata.

## Što još provjeriti prije dijeljenja

- Klik na **e-mail**: otvara program za slanje pošte prema `zmacesic@gmail.com`.
- Klik na **LinkedIn**: otvara tvoj profil. LinkedIn adresa preuzeta je iz tvoje poruke; ako je promijeniš, ažuriraj je u `index.html` i u `.github/scripts/prepare_seo.py`.
- Jesu li opisi u rubrici **Moja uloga** točni i odgovaraju tvom stvarnom doprinosu.
- Smiješ li javno prikazivati nazive, logotipe i snimke poslovnih projekata.
- Provjeri izgled na mobitelu i desktopu nakon objave, kao i karticu pri dijeljenju poveznice (društvene platforme ponekad zadržavaju staru sliku u cacheu).

## Uređivanje

- Sadržaj: `index.html`
- Dizajn i boje: `assets/styles.css`
- Interakcije: `assets/script.js`
- Slike: `assets/img/`
- GitHub objava i SEO: `.github/workflows/deploy.yml` i `.github/scripts/prepare_seo.py`

## Privatnost

Nema kontaktnog obrasca, praćenja analitikom ni povezivanja s bazom podataka. Objavljeni e-mail je javno vidljiv i mogu ga indeksirati tražilice. MEVA slika namjenski je ilustrirana, bez stvarnih poslovnih podataka.
