FF PROFILE TRACKER — FREE VERSION

Is version mein:
- FFC API key ki zaroorat nahi.
- Node.js ya paid server ki zaroorat nahi.
- Cloudflare Pages par static site + Pages Function deploy hoti hai.
- Free pages.dev subdomain milta hai.
- UID test value 12022250 aur India region prefilled hai.

IMPORTANT:
Player API community-maintained third-party endpoint hai, official Garena API nahi.
No-key access, uptime, response fields, and continued availability guaranteed nahi.
Provider undocumented/internal game endpoints use karta hai; provider ke rules aur Garena terms follow karein.
Private account data fetch nahi hota. Sirf provider ke response mein jo public fields honge wahi show honge.

DEPLOYMENT:
1. ZIP extract karein.
2. GitHub par public repository banayein (repository name e.g. ff-profile-tracker).
3. Is folder ke files repository ke root mein upload karein. Ensure index.html, app.js, style.css and functions/api/player.js root paths par hon.
4. Cloudflare account banayein / sign in karein.
5. Workers & Pages > Create application > Pages > Connect to Git.
6. GitHub repository choose karein.
7. Framework preset: None.
8. Build command: blank ya `exit 0`.
9. Build output directory: `/` (agar dashboard root directory setting maange, root choose karein; output directory blank/`.` as supported by UI).
10. Deploy. Cloudflare Pages URL `project-name.pages.dev` dega.

TEST:
Open deployed URL. UID 12022250, India selected hai. SEARCH dabayein.
Agar provider unavailable/CORS nahi, Pages Function proxy backend fetch karega. Agar provider endpoint band ya changed hua, app error dikhayegi; fake profile nahi banayegi.

Hosting plan free-tier limits ke subject hai. Custom .com domain included nahi.
