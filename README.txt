My Diet - Personal PWA v2
========================
Features: dashboard, food log and approximate nutrition database, body progress, workout log, local rule-based coach, JSON backup/restore, light/dark theme, offline cache.

Compatibility: retains the existing localStorage key "mydiet-v1". Existing settings and measurements are retained; food and workout logs are added. Data remains local to this browser/device; no cloud sync or login.

Deployment: replace index.html, manifest.webmanifest and sw.js in the existing GitHub repository root on main. Wait for Pages to redeploy. On phone, open the site while online once and reload. Export a backup before clearing browser/site data.

Nutrition values are estimates; check food labels and preparation methods.


AI FOOD SCANNER (OPTIONAL)
1. The PWA remains hosted on GitHub Pages and is not an APK.
2. Deploy cloudflare-worker.js as a Cloudflare Worker.
3. In Worker Settings > Variables and Secrets, add a secret named GEMINI_API_KEY.
4. Create a Gemini API key in Google AI Studio. Keep it only in the Worker secret; never add it to GitHub or the PWA.
5. Deploy the Worker and copy its https://...workers.dev URL.
6. In My Diet > Food, paste the Worker URL into "رابط خدمة التحليل" and use the scanner.
7. Image analysis requires internet. Manual food logging and saved local data continue to work offline.
8. AI estimates from photos are approximate. Oil, sauces, hidden ingredients and portion size may be misestimated; review before saving.
9. Free-tier availability, quotas and model access can change. The Worker currently uses Gemini 2.5 Flash; model access depends on Google AI Studio account availability.
