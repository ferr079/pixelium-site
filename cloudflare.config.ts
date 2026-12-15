// Config du Worker — remplace wrangler.toml depuis @astrojs/cloudflare 15 (site#256).
// Généré par `cf migrate` (cf 1.1.0), commentaires de wrangler.toml repris, secrets
// déclarés à la main. Deploy : `cf deploy --prebuilt` (.github/workflows/deploy.yml).
import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "pixelium-site",
		// Relevée le 2026-10-14 (était 2025-01-01) ; plafond = date max du workerd local.
		// Au-delà du 2026-08-04, Node.js est actif par défaut (nodejs_compat implicite) —
		// aucune route API n'en dépend, process.env n'est lu qu'au build
		// (src/lib/gh-card.ts, prerender Node).
		compatibilityDate: "2026-10-13",
		// Pas de `domains`/`routes` ici : pixelium.win/www sont déjà attachés en Custom
		// Domains (Workers Domains API, indépendant de ce fichier). Une route même en
		// custom domain fait passer l'outil de deploy par un check de conflit zone
		// (`GET /zones/{zone}/workers/routes`) qui exige une permission Zone que le token
		// CI (account-scoped) n'a pas → deploy cassé (constaté 24/07 avec wrangler).
		// workersDev:false : *.workers.dev contournerait les protections de la zone
		// pixelium.win (audit sécu Grok #18, P1). Contrôlé par grep dans ci.yml/deploy.yml.
		workersDev: false,
		observability: {
			// Workers Logs. Sans ce bloc, `observability` reste à null côté API et les
			// `console.error` des endpoints (history/record, history, chat) ne sont
			// persistés NULLE PART : le snapshot horaire pouvait échouer en silence
			// (vérifié absent sur les deux Workers le 2026-08-16).
			enabled: true,
			// Workers Issues (bêta ouverte 2026-09-30) : regroupe exceptions, 5xx et
			// console.error. Doit rester ici : un deploy sans ce bloc DÉSACTIVE Issues,
			// même s'il a été activé au dashboard.
			issues: {
				enabled: true,
			},
		},
		env: {
			HISTORY_DB: bindings.d1({
				name: "pixelium-history",
				id: "3b74f11d-4be8-42aa-b303-2885ba5b52a3",
			}),
			SESSION: bindings.kv({
				id: "c6b9d2a3e87549ad9169c88e11384683",
			}),
			STATUS_KV: bindings.kv({
				id: "52300c6bc4a548af882ee63b6422a471",
			}),
			STATS_KV: bindings.kv({
				id: "299a7b4537b049649736e23b84753a6a",
			}),
			AI: bindings.ai({}),
			// Rate limiting atomique (fix F-001, infra/homelab-infra#97) — fenêtre minute,
			// anti-rafale. Le binding natif ne supporte que period 10/60s ; la fenêtre heure
			// reste un compteur KV (course bornée par ce limiteur → over-count négligeable).
			CHAT_RL: bindings.rateLimit({
				namespace: "1001",
				simple: {
					limit: 4,
					period: 60,
				},
			}),
			// Secrets Worker : valeurs posées hors config (`cf workers secrets`), jamais dans
			// ce dépôt mirroré en public. Déclarés pour que le deploy les conserve —
			// `cf migrate` ne les reprend pas (wrangler.toml n'en déclarait aucun).
			HISTORY_KEY: bindings.secret(), // /api/history/record
			BREACH_FLAGS: bindings.secret(), // /api/breach (CSV)
			GAME_FLAG: bindings.secret(), // présent en prod au 15/12, plus lu par src/
		},
	},
});
