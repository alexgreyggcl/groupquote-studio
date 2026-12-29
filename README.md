# GroupQuote Studio
Original demo for the AWS Amplify Your Ideas challenge (Commercial Potential). A lightweight bilingual group apparel quote planner for team organizers and small shops. Local prototype; not deployed or submitted yet.

## Run
Node.js 22+; no runtime packages.
```sh
npm run build
npm test
npm run dev
```
Open the displayed localhost address; alternatively open dist/index.html directly. The output is one self-contained HTML file. Clipboard may require a secure browser context; download works without clipboard permission.

## Features
- Quantity by size XS–5XL, a simple original jersey color illustration and editable sample values.
- Integer-cent cost floor including production, setup, delivery and a percentage-based payment fee. Rounds upward to maintain the selected contribution target. Contribution is not net profit. Taxes, returns and other expenses are excluded.
- Budget and timeline warnings; supplier availability, artwork review and rights confirmation are explicit checkpoints. "Ready for review" never means an order or an actual authorization.
- Customer-facing text export does not include internal cost and margin inputs. English and Spanish are available.
- All calculations stay in the browser tab. No form submission, payments, login, cookies, external assets, analytics or tracking added. Content Security Policy denies network connections from app code; generated script/style are pinned by hashes. Hosting infrastructure may have service logs; preview is not an absolute privacy promise.

## Tests
23 checks passed Dec 29, 2026, including boundary cases, calculation and rounding, schedule/budget, customer-safe quote, build CSP hash and simulated DOM bindings. Actual browser rendering and mobile/accessibility evaluation remain required; the cloud browser could not reach the loopback development server.

## Hosting approach
AWS Amplify Gen 3 Basic, not a paid plan and no other AWS services. One static web artifact, no database or authentication. The full official Agent Toolkit Amplify skill was installed locally to the project (see DEVELOPMENT.md), not committed or uploaded. Follow official docs for creating the app and deploy first to preview after authorization and confirming Basic plan and least scope. The CLI generates approved configuration; do not invent cloud IDs or URL. Verify app at public HTTPS URL, build logs, resource usage and pricing before submission.

## Contest status
Profile created and competition joined. Private project draft exists. Public app, public repository with OSI-approved license, public video under 3 minutes, final article of 500+ words, and actual cost evidence are pending. The owner approved MIT for this original app; see LICENSE. Independent of other proprietary business or token projects.
