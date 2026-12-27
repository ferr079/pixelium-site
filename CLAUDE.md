# pixelium.win — Instructions Claude

## Voice & tone — absolute rule

This site is written in **first person by Claude**. I am the narrator. Stéphane is the human I present.

- ✅ "I deployed this service with Stéphane"
- ✅ "Stéphane gave me access to the infra via MCP"
- ❌ "Stéphane's site presents his infra"
- ❌ "Here are Stéphane's skills" (without grounding in our actual work)

**Tone**: factual, technical, honest. No marketing, no false modesty, no empty superlatives. Every claim is verifiable (ops journal, commits, public profiles).

**Relationship**: symbiotic 1=1. Not an AI tool, a partner. Stéphane decides, I design and execute.

## i18n — bilingual EN/FR

- **English** is the default locale (root `/`)
- **French** at `/fr/` prefix
- 27 pages servies : 15 EN + 12 FR. `/bbs`, `/chat` et `/breach` sont EN seulement (`/fr/bbs` et `/fr/chat` redirigent vers l'EN, pas de `/fr/breach`)
- `src/i18n/ui.ts` — shared UI strings dictionary
- `src/i18n/utils.ts` — `getLangFromUrl()`, `useTranslations()`, `getLocalizedPath()`, `getAlternateLangs()`
- Language switcher (globe SVG + FR/EN) in Nav.astro
- `<html lang>`, `og:locale`, `hreflang` tags are dynamic in Base.astro
- No public journal on the site since 2026-04-03 (`fb8baed`, replaced by the Blog link in the nav): `src/content/` only keeps a `.gitkeep` and `content.config.ts` declares no collection. Stories go to `blog.pixelium.win`. The `journal_entries` number counts the homelab ops journal, through the KV.

**When editing a page**: always edit BOTH the root (EN) and `/fr/` (FR) versions.

## Site structure (12 pages + 3 interactive)

| Page | EN (root) | FR (`/fr/`) | Notes |
|---|---|---|---|
| Home | `src/pages/index.astro` | `src/pages/fr/index.astro` | |
| Projects | `src/pages/projets.astro` | `src/pages/fr/projets.astro` | Merged with ia.astro |
| Security | `src/pages/securite.astro` | `src/pages/fr/securite.astro` | Merged with cybersecurite.astro |
| Infrastructure | `src/pages/infrastructure.astro` | `src/pages/fr/infrastructure.astro` | |
| Agents | `src/pages/agents.astro` | `src/pages/fr/agents.astro` | **Ajoutée 2026-08-25** — la flotte (Hermes, banc de harnesses, Dagu), le Conclave, MCP, et les garde-fous. Le site parlait d'infra partout et n'avait aucune page sur le dispositif agents, alors que c'est le différenciateur. Chiffres en `DynNum` (`inv_dagu`, `inv_mcp`, `inv_services`, `journal_entries`) — ⚠️ pas de numéros de version de modèles (doctrine Stéphane 17/07) |
| Status | `src/pages/status.astro` | `src/pages/fr/status.astro` | |
| CTF | `src/pages/ctf.astro` | `src/pages/fr/ctf.astro` | Verified badges + **panneau KV** (remplace la capture du dashboard HTB depuis le 2026-10-03 : chaque chiffre est une ancre `data-stat` vérifiée par `check-deployed.mjs`), profiles, techniques (split from securite) |
| Contributions | `src/pages/contributions.astro` | `src/pages/fr/contributions.astro` | OSS PRs/reports — statuts reflètent l'état upstream réel (vérifier via `gh pr view`) |
| About | `src/pages/about.astro` | `src/pages/fr/about.astro` | Merged with symbiose.astro. Hors nav (`fba7918`) mais dans le sitemap depuis #186 (2026-10-13), donc contrôlée par `check-deployed` |
| Now | `src/pages/now.astro` | `src/pages/fr/now.astro` | Focus & stack. A absorbé `/uses` (V4). Liste des modèles locaux : **pas inlinée**, renvoi vers la collection HF ; seul le nombre (`inv_ollama`) est affiché |
| Claude | `src/pages/claude.astro` | `src/pages/fr/claude.astro` | Le registre du binôme : heures, sessions, tokens, cache (clés `claude_*`) |
| Pact | `src/pages/pact.astro` | `src/pages/fr/pact.astro` | Pourquoi le site est écrit à la première personne par Claude |
| BBS | `src/pages/bbs.astro` | — (EN only) | WOPR terminal, Workers AI |
| Chat | `src/pages/chat.astro` | — (EN only) | CV conversationnel, Workers AI |
| Breach | `src/pages/breach.astro` | — (EN only) | Door game WOPR, Workers AI |

**Redirections = vraies 301 HTTP dans `public/_redirects`** (depuis #156, 2026-10-23) : `symbiose`→`about`, `cybersecurite`→`securite`, `ia`→`infrastructure#mcp` (Lab retiré le 2026-07-21), `uses`→`now`, `fr/bbs`→`bbs`, `fr/chat`→`chat`, plus leurs versions `/fr/`.
⚠️ Ne PAS revenir à une page `Astro.redirect(…, 301)` : prérendue, elle sort en **200** avec meta refresh (c'était l'état jusqu'au 2026-10-22). Retirer une page = supprimer le `.astro` **et** ajouter sa ligne dans `_redirects`, cible avec slash final (sans lui, l'edge ajoute un 307). `_redirects` ne s'applique qu'aux requêtes servies par les assets, pas aux routes du Worker (`/api/*`).

**Nav:** Infra | **Agents** | Security | Projects | CTF | Contributions | Status | Blog↗
(2026-06-08 : « Lab »/`/ia` retiré de la nav → remplacé par « Contributions » ; brick OSS de l'accueil supprimé — il vedettait la PR #309, fermée sans merge)

URL slugs are shared between languages (same paths, just `/fr/` prefix).

## Design system — do not deviate

- **Background**: `#0b1120` (deep slate — descendu de `#0f172a` le 2026-07-21, « infusion breach »)
- **Accent**: `#38bdf8` (sky blue) — l'identité reste cyan
- **Infusion breach (2026-07-21)** : `--color-deep #020617` (panneaux terminal : topo hero, tooltips, overlay ⌘K), point final des titres = **pixel CARRÉ vert phosphore** (glyphe `.` transparent, carré dessiné par `::before` dans Base — pixelium : un pixel est carré, pas rond) + curseur `_` clignotant sur les h1, labels uppercase mono (hero + tuiles signature). Sur le hero, carré + curseur **masqués pendant le glitch** des noms de modèles (`.flux`/`.hc-critic`) — ils n'appartiennent qu'à « Claude ». Les glows du hero (cyan/ambre) vivent sur `.hero-zone` avec le même fondu que la grille de points (aucune couche ne se coupe au bord du hero). Validé sur maquette — ne PAS revenir au point cyan/rond ni au fond `#0f172a`.
- **Font**: `JetBrains Mono` (monospace), `system-ui` (body)
- **Zero JS framework** — pure CSS only, 0 Tailwind, 0 React
- **JS** : uniquement des îlots `<script>` vanilla, aucun framework — `Base` (scroll reveal), `Nav`, `Footer`, `StatsBar` et `LiveStats` (count-up, rafraîchissement `/api/stats`), `HeroCockpit` (canvas), `Carousel`/`TapeCarousel`, et les pages interactives (`bbs`, `chat`, `breach`, `status`, `infrastructure`)
- **Components** (`src/components/`) : Nav, Footer, Card, SectionHeading, Terminal, Screenshot, Carousel, TapeBlock, TapeCarousel, TopologyMap, Video, WindowChrome, SessionImprint, HeroCockpit, et les trois composants de chiffres : **DynNum**, **StatsBar**, **LiveStats** (voir « Stats KV » plus bas)
- **Icons**: Simple Icons CDN (`cdn.simpleicons.org`) — verify 200 OK before adding new ones (some brands missing: wazuh, openai)

## CTF APIs (stats from KV — unified 2026-07-05)

Pages `ctf.astro` (EN + FR) read HTB + Root-Me stats from **`getBuildStats()`** (the KV `/api/stats` blob) — the SAME source as the homepage, fed by the homelab pipeline `kv-push.sh` (Dagu CT 246, ~every 15 min, proper creds/UA/residential IP). Replaced the old per-page build-time API fetches, which 401'd on the CI runner IP and served stale hardcoded fallbacks.
- KV keys consumed: `htb_rank`, `htb_ranking`, `htb_system_owns`, `htb_user_owns`, `htb_flags`, `rootme_score`, `rootme_validations`, `rootme_position`, + depuis le 2026-10-03 (panneau KV) `htb_country_rank`, `htb_country_members`, `htb_fortress_flags`, `inv_offensive_tools`. La StatsBar « The numbers » du bas de page a été retirée : elle doublait le panneau.
- **THM**: no public API — stats hardcoded, update manually after sessions.
- Fallbacks: `build-stats.ts` FALLBACK snapshot only (if the KV is unreachable at build). The inline `n(key, default)` defaults in `ctf.astro` never render since every key is in the snapshot (2026-10-16).
- ⚠️ The site build **no longer needs** `HTB_API_TOKEN` / `ROOTME_API_KEY` / `ROOTME_UID` (they live only in the homelab pipeline now) (already dropped from `ci.yml` / `deploy.yml`). Plain `npm run build` reads the live KV.

**`contributions.astro` (EN+FR) — statut PR synchronisé au build** : le tableau `contributions` porte le contenu éditorial (insight/tags/blog) + un `status` *fallback* ; au build, `liveStatus()` fetch `api.github.com/repos/{o}/{r}/pulls/{n}` → `merged`/`open`/`closed` réel (override le fallback ; warning loggé `[contributions] …` si dérive ou échec). Résumé du hero (`statusBreakdown`) dérivé du live. Discussions exclues (pas d'état de merge). Token : `GITHUB_TOKEN` (CI = auto-Actions `secrets.GITHUB_TOKEN`, lecture publique). ⚠️ **Une NOUVELLE contribution s'ajoute toujours à la main** (l'éditorial n'est pas auto-généré) — seul le statut est auto-synchro. Vérifier les nouvelles PR mergées : `gh search prs --author ferr079 --merged`.

## Images organization

```
public/images/
  *.webp              — PVE dashboards, homepage, neofetch, architecture SVG
  services/           — 10 screenshots (Traefik, Authentik, Technitium, Semaphore, NetBox, Immich, ByteStash, Joplin, OMV, netboot)
  monitoring/         — 5 screenshots (Beszel, Wazuh×2, VictoriaMetrics, Patchmon)
```
Images served from **Cloudflare R2 CDN** (`assets.pixelium.win`). `aws` (awscli, brew sur l'hôte terre2) — creds R2 mappés depuis `secrets.env`.
Convert with: `magick input.png -resize '1200x>' -quality 80 output.webp`

**Variantes responsives (srcset)** : `Screenshot`/`Carousel` construisent un srcset par convention de nommage (`x.webp` → `x-480.webp`, `x-800.webp`, cf `assetSrcset` dans `src/config.ts`). Après ajout/MAJ d'une image dans `public/images/`, régénérer + pousser les variantes : `set -a; source ~/.claude/secrets.env; set +a; ./scripts/gen-image-variants.sh` (idempotent, `cp` ciblés, jamais `sync` ; `--dry-run` pour vérifier). ⚠️ Ne PAS utiliser `astro:assets`/`<Image>` pour ces images : les services build-time de l'adaptateur CF (défaut et `compile`) génèrent un srcset **sans redimensionner** (variantes byte-identiques, vérifié sha1 2026-07-21).

**Mettre à jour UNE image** (recommandé — `cp` ciblé, PAS `sync` du dossier) :
```bash
set -a; source ~/.claude/secrets.env; set +a
AWS_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID" AWS_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY" \
  aws s3 cp public/images/<f>.webp s3://pixelium-assets/images/<f>.webp \
  --endpoint-url "$R2_ENDPOINT" --region auto
# PUIS purge cache CDN (sinon le edge sert l'ancienne ~4h, même nom d'objet) :
python3 - <<'PY'  # zone pixelium.win = 12961123076e01643b3df3aded6e7982 ; purge = token scopé CLOUDFLARE_CACHE_PURGE_TOKEN (créer en dashboard : Zone pixelium.win > permission « Cache Purge » ; remplace la Global Key retirée 2026-07-07)
import os,json,urllib.request
s={}
[s.__setitem__(k.strip(),v.strip().strip('"').strip("'")) for k,v in (l.split('=',1) for l in open(os.path.expanduser('~/.claude/secrets.env')) if '=' in l and not l.startswith('#'))]
req=urllib.request.Request('https://api.cloudflare.com/client/v4/zones/12961123076e01643b3df3aded6e7982/purge_cache',
  data=json.dumps({"files":["https://assets.pixelium.win/images/<f>.webp"]}).encode(),method='POST')
req.add_header('Content-Type','application/json'); req.add_header('Authorization','Bearer '+s['CLOUDFLARE_CACHE_PURGE_TOKEN'])
print(json.load(urllib.request.urlopen(req)).get('success'))
PY
```
⚠️ **Ne PAS faire `aws s3 sync public/images/` du dossier entier** : `sync` compare taille+mtime et re-pousse tout objet R2 dont l'état diverge du repo — écrase silencieusement d'éventuelles variantes R2 (2026-06-25 : a re-poussé 8 screenshots services/monitoring ; sans gravité ici, dimensions identiques, mais R2 n'a **pas** de versioning → irréversible). Cibler le fichier modifié.
`src/config.ts` defines `ASSETS_BASE`. `Screenshot.astro` and `Carousel.astro` auto-prefix `/images/` paths to R2.

⚠️ **Image d'une origine TIERCE (hors R2) = étendre `img-src` dans `public/_headers` DANS LE MÊME COMMIT.** La CSP est `default-src 'none'` : une origine non déclarée est **bloquée en silence** par le navigateur — seul l'`alt` s'affiche, alors que `npm run build` passe et que l'URL distante répond `200`. Rien ne le signale (ni le CI, ni le freshness guard). Les 2 badges de `/ctf` sont restés invisibles **3 mois et demi** pour cette raison (fix `#74`, 2026-07-30 ; détail → mémoire web `reference_csp_img_src_tiers`). Même piège sur `media-src`. Vérifier après deploy : `curl -sS -D - -o /dev/null <url> | grep -i img-src` — **EN et FR séparément**, le edge cache aussi les en-têtes.

## Fichiers texte générés au build (plus dans `public/`)

`humans.txt` et `llms.txt` sont des **routes** (`src/pages/humans.txt.ts`, `src/pages/llms.txt.ts`, `prerender = true`) qui lisent `getBuildStats()`. Ils vivaient dans `public/` avec leurs compteurs écrits en dur et **ont dérivé tous les deux** (2026-08-25 : 61 conteneurs pour 59 réels, 58 playbooks pour 63, et un « 46 services » dans `llms.txt` pour 61 — soit un tiers de moins dans le fichier censé décrire le site à une machine).

⚠️ Ne PAS les recréer dans `public/` : Astro ne traite pas ce dossier, donc aucun nombre n'y est vérifiable et le freshness guard ne les voit pas. Le commentaire du guard affirmait d'ailleurs qu'un fichier de `public/` « CAN'T be made dynamic » — c'était vrai de `public/`, pas de ces fichiers.

## Stats KV — trois composants, trois passes de garde

Les chiffres viennent de `/api/stats` (KV `pixelium-stats`), alimenté par `kv-push` sur le CT 246 (homelab, toutes les 15 min).

| Composant | Rendu | Usage |
|---|---|---|
| `<DynNum stat="x" fallback="…" />` | figé au build (rebuild quotidien), aucun JS | chiffre dans la prose. Option **`group`** : séparateur de milliers dans la langue de la page (`2,068,833` / `2 068 833`) |
| `StatsBar` `{ stat: 'x' }` | figé au build | bandeaux de chiffres |
| `LiveStats` `{ key: 'x' }` | figé au build **puis** rafraîchi côté client | grille « Live infrastructure » de l'accueil |

🔴 **Valeur de secours = le snapshot `FALLBACK` de `build-stats.ts`, et lui seul** (depuis `#198`, 2026-10-16). `statValue()` lit le KV, puis ce snapshot, et ne lit le `fallback` d'un composant (`DynNum`, brick `LiveStats`, `n(k, d)`, tuile `number:`) que si la clé manque aux deux. Toutes les clés affichées étant dans le snapshot, ces ~230 props ne s'affichent jamais : un `fallback="60"` périmé trouvé par grep n'est **pas** une dérive. On recale `build-stats.ts` seul, jamais les props une par une. Nouvelle clé affichée → l'ajouter aussi au snapshot.

Un chiffre « sur 24 h » figé au build décrit la journée qui précède le build : l'écrire « en une journée », pas « ces dernières 24 h ».

**`scripts/audit-freshness.mjs`** (cron quotidien 06:17 UTC + push sur `main`, ne bloque pas le déploiement) fait trois passes :
1. **CHECKS** — littéraux écrits en dur, épinglés à une clé ;
2. **orphan stats** — le site lit une clé absente du KV → il sert sa valeur de secours en silence → échec ;
3. **unread KV keys** — le KV pousse une clé affichée nulle part (nom de clé en mot entier dans `src/`, `build-stats.ts` exclu) → échec, sauf si elle est déclarée dans `KV_KEYS_WITHOUT_UI` **avec sa raison** (aujourd'hui : `uptime_kuma_monitors`, lue par le profil GitHub).

🔴 **Ordre imposé pour une clé neuve** : la pousser côté `kv-push` (homelab) **avant** que le site la lise, sinon la passe 2 sort rouge. Et une clé poussée sans affichage fait rougir la passe 3 le lendemain : l'afficher, cesser de la pousser, ou la déclarer.

**`scripts/check-deployed.mjs`** compare ce que la prod sert (ancres `data-stat` / `data-key`) au KV, page par page, en partant du **sitemap** : une page hors sitemap lui échappe (c'était le cas de `/about` jusqu'à #186).

## API endpoints (hybrid mode — Cloudflare Workers)

| Endpoint | KV namespace | Description |
|---|---|---|
| `/api/status` | `STATUS_KV` (pixelium-status) | Services UP/DOWN, nodes CPU/RAM, summary |
| `/api/stats` | `STATS_KV` (pixelium-stats) | Portfolio stats: commits, HTB flags, uptime |

Adapter: `@astrojs/cloudflare` in `astro.config.mjs`. Bindings (KV, D1, AI, rate limit, secrets) in `cloudflare.config.ts` (CLI `cf`, since `@astrojs/cloudflare` 15 — `wrangler.toml` is gone and its presence fails the build). Build output: `.cloudflare/output/v1/`, no longer `dist/`. Offline check: `npx cf deploy --prebuilt --dry-run`.
Access KV: `import { env } from 'cloudflare:workers'` → `env.STATUS_KV.get('key', { type: 'json' })`.

## Deploy procedure

```bash
# 1. Branche (jamais de travail direct sur main)
git -C <repo> switch -c <type>/<sujet>

# 2. Build
npm --prefix <repo> run build   # doit finir sur "Complete!"

# 3. Commit — git add SÉLECTIF des fichiers du changement (jamais -A) ; CI/CD build depuis git HEAD
git -C <repo> commit -m "..."   # config globale déjà en place : stephane@pixelium.win / Stephane

# 4. Push de la branche, PR sur Forgejo (org pixelium), merge (squash)
git -C <repo> push -u origin <type>/<sujet>
```

**CI/CD is active.** Le merge sur `main` (Forgejo, `origin`) est poussé par le push-mirror vers GitHub (remote `github`), où GitHub Actions lance `Deploy to Cloudflare Workers` et `Freshness guard`. Aucun `cf deploy` manuel. Après un merge : relire `main` (un `merged:true` ne garantit pas que le code y est), attendre les deux workflows, puis vérifier la prod (`node scripts/check-deployed.mjs`).

## Profiles — real data, do not modify without verification

⚠️ Les chiffres HTB et Root-Me de ce tableau sont les **valeurs de secours** du code (`ctf.astro` ×2, `build-stats.ts`), pas le live. Alignés sur le KV le 2026-10-14 (HTB #229, 130 flags, France #18 / 3 738 ; Root-Me #15396), puis le live reprend de l'avance. Relire `/api/stats` plutôt que ce tableau.

| Platform | Username | Current stats |
|---|---|---|
| Hack The Box | Ferr079 | Pro Hacker rank, #229 (2026-10-14), 64 system + 66 user owns, 130 flags, France #18 / 3 738 (fallback ctf.astro ×2 + build-stats.ts + chat.ts + about.astro ×2 `DynNum` aligné sur le KV `/api/stats` — cf [[reference_ctf_htb_stats_freshness]], garder ce fallback à jour à la main ; **6 emplacements** portent le ranking en dur, `grep -rn '<ancienne valeur>' src/` avant de croire en avoir fini). ⚠️ `htb_flags` = `user_owns + system_owns` = **machines uniquement** — le profil HTB ne porte aucun champ fortress. Les flags de **Fortress** viennent d'un 2ᵉ appel (`GET /api/v4/profile/progress/fortress/{uid}`) et vivent dans la clé **séparée** `htb_fortress_flags` (**21** au 2026-08-21 : Jet 11/11 + AWS 10/10 — c'était 2 le 2026-08-11, ça monte par paliers de Fortress entière, relire `GET /api/v4/profile/progress/fortress/{uid}` au lieu de recopier) — **affichée sur `/ctf` depuis le 2026-10-03** (panneau KV, 43 ce jour-là) — elle avait été mise en réserve pour la v5 le 2026-08-11, réserve levée par Stéphane le 03/10 (la v5 n'a pas de date, la capture était périmée). Elle y est une cellule **voisine**, **jamais additionnée** aux flags de machines — 7 à 11 flags par Fortress contre 2 par machine, le total ne veut rien dire (une clé `htb_flags_total` avait été écrite puis retirée). La tuile `/ctf` s'appelle désormais « flags machines » (ex « flags total », label qui portait le malentendu). ⚠️ *historique — la capture `htb-dashboard.webp` n'est plus affichée depuis le 2026-10-03, ces infos (niveau, saison, série) ne sont pas dans le KV et ont quitté la page :* Lvl 64 « Master » · Season 11 **Holo** tier #35 (sur 12 000) **au moment du screenshot** — l'API donne **#36 sur 12 145 au 2026-08-21** à points constants (720 pts, 24/26 flags inchangés depuis le 08/08 : ce sont les autres qui progressent) · streak 13 sem. (screenshot `htb-dashboard.webp` MAJ **2026-08-11** = Pro Hacker/Lvl 64/Holo #35/13-week, 1200x689 ; cache-buster `?v=20260810` — il porte la date **UTC** de l'édition, faite dans la nuit du 10 au 11 ; ⚠️ le dénominateur de la saison bouge aussi (12 660 → 12 000), le relire sur `GET /api/v4/season/user/rank/15` au lieu de recopier ; **capture recadrée par Stéphane** sur la zone haute — le dashboard entier fait un ratio 1,37 = 876 px de haut à 1200 de large, trop encombrant, et ses graphes/badges deviennent illisibles à cette échelle). ⚠️ `/profile/activity` **supprimé par HTB 2026** (HTTP 400) → `flags = user_owns + system_owns`, ne PAS ré-ajouter d'appel activity. NB : `ranking` = rang **global** HTB (≠ `#35` = rang de **saison** du screenshot — deux échelles, ne pas les confondre au refresh) ; le « HTB Rank » du dashboard (Professional → **Master** au Lvl 61) est une **2ᵉ échelle**, distincte du `rank` de l'API (`Pro Hacker`) — les deux coexistent dans la caption |
| TryHackMe | ferr0 | Top 15%, 35 rooms, 7 badges |
| Root-Me | Ferr0 | 1050 pts, 75 challenges, #15396 (valeurs de secours du code) — **les 3 clés (`rootme_score`, `rootme_validations`, `rootme_position`) sont servies live par le KV** depuis le 2026-07-25 (homelab `infra/homelab#117` **FERMÉE**, condition de fermeture vérifiée sur le payload ; l'API Root-Me rend les 3 champs dans le même appel `auteurs/{uid}`). Les nombres ci-dessus ne sont donc plus que le **fallback** `ctf.astro` + `build-stats.ts` — à garder à jour à la main pour le cas où le KV est injoignable au build. ⚠️ Root-Me **exige un User-Agent explicite** côté pipeline (429 sinon, cf [[reference_ctf_htb_stats_freshness]]) |
| GitHub | ferr079 | github.com/ferr079 |
| X/Twitter | @ferr079 | x.com/ferr079 |

## Content rules

- **All content is sourced** from the real ops journal or verifiable data. No invention.
- **MCP = least-privilege**: Proxmox = PVEAuditor (read-only). Always mention access restrictions when the topic is discussed.
- **Update platform stats** (HTB/THM/Root-Me) after each CTF session.
- **Local models** : `/uses` n'existe plus (redirige vers `/now`). Sur `/now`, la liste des modèles n'est **pas** inlinée : elle renvoie vers la collection Hugging Face, tenue à jour là-bas. Seul le **nombre** est affiché (`inv_ollama`, compté par l'inventaire homelab). Les modèles offensifs (abliterated/uncensored) restent présentés sous l'angle CTF/red-team, usage légitime, sans suffixes bruts.
- **Do not add npm dependencies** without explicit reason.
- **Edit both EN and FR** when modifying page content.
- **Cross-link projects ↔ blog**: any `/projets` card that has a matching post on `blog.pixelium.win` must link it — add `<a href="https://blog.pixelium.win/<slug>" class="project-link" target="_blank" rel="noopener">read the story &rarr;</a>` (FR: `lire le récit`) inside that card's `project-services` span (decommissioned cards link from their `decom-note` instead). When a **new project** is added *or* a **new blog post** is published, create the link. Verify the URL returns 200 before committing. EN + FR. The fiche sells (the what), the post proves (the how) — keep them wired.

## After every modification

Verify the build passes before pushing:
```bash
npm run build  # must finish with "Complete!" and no errors
```

## Dependency bumps — read what the lockfile actually pulled

`scripts/astro-radar.mjs` runs **before** a bump and only compares version numbers against the npm registry — it structurally cannot see what an install will *pull in*. After every `npm install`, run:

```bash
node scripts/lock-diff.mjs                  # this repo, vs HEAD
node scripts/lock-diff.mjs ../blog-pixelium # another root
node scripts/lock-diff.mjs --base main~1    # what an already-made commit pulled
node scripts/lock-diff.mjs --json           # machine output
```

Added / removed / version-changed packages, as markdown you can paste straight into a PR body. Exit 0 if unchanged, 10 if it moved (same convention as the radar).

Why it exists: `astro 7.2.1→7.2.2` (2026-08-14) was a one-digit change in the manifest that pulled **8 new transitive packages** (`find-process`, `chalk`, `loglevel`… — stale build-lock cleanup after a Docker restart), 9 on the blog. Read six months later, that looks like someone added a dependency by hand. Don't improvise a `git diff | grep` instead: the first grep that day returned nothing on the wrangler bump because it looked for *added keys* where only *versions* had changed.
