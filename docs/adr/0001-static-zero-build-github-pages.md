# 0001. Pure Static ES Modules + Vendored KaTeX for GitHub Pages

Status: accepted

We deploy `ml-exam-web/` directly to GitHub Pages (`AndrewQng/huce-ml-exam-prep`) as a zero-build static web application using native ES Modules, vanilla CSS, and vendored KaTeX assets instead of a bundler/framework pipeline (React/Vite/Next.js) or backend server. This choice guarantees zero server dependency, instant publishing straight from the `main` branch without CI build breakage, zero external CDN failures when rendering mathematical formulas, and clean isolation from the copyrighted/large source PDFs stored outside the repo in `../Học Máy/`.
