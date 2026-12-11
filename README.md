<p align="center">
  <img src="public/images/face.webp" alt="Cartoon of Nishtha" width="120" />
</p>

<h1 align="center">✦ nishtha's portfolio ✦</h1>

<p align="center">
  a cosy little corner of the internet where I keep the things I've built 🌙
</p>

<p align="center">
  <img src="public/images/avatar.png" alt="Illustration of Nishtha coding at her desk under a lamp" width="560" />
</p>

---

## 🍓 what's inside

- **About**: who I am, with a sticker portrait and some floating stars
- **Experience**: where I've shipped software
- **Projects**: things I've built (tap _Show highlights_ for the nerdy details)
- **Designs**: illustrations I made for fun
- **Contact**: say hi 👋

Dark mode is the default. Tap the ☀️ to switch to light.

## 🧁 made with

Next.js 16 · React · TypeScript · Tailwind CSS v4 · lots of CSS animations

## 🌱 run it locally

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000) ✨

| command         | what it does             |
| --------------- | ------------------------ |
| `npm run dev`   | starts the dev server    |
| `npm run build` | makes a production build |
| `npm run start` | runs that build          |
| `npm run lint`  | checks the code          |

## 🗂️ where things live

```
src/
├── app/          pages, layout, styles, favicon, share image
├── components/   each section of the page
├── data/         all the text: projects, experience, skills ← edit me!
└── lib/          small helpers
public/images/    pictures, illustrations, screenshots
```

Want to change the words? Almost everything lives in `src/data/portfolio.ts`.

## 📄 resume

The resume PDF is built from the same `src/data/portfolio.ts`, so the site and the resume always say the same thing. After editing the words, rebuild it with:

```bash
npm run resume
```

That writes `docs/nishthapnt_resume.pdf` and copies it to `public/`, where the site's Resume button opens it. It needs the [Typst](https://typst.app/open-source/) CLI (`cargo install typst-cli`, or grab a release binary). The layout lives in `docs/resume/resume.typ`.

## 💌 say hi

[GitHub](https://github.com/nishthapnt) · [LinkedIn](https://www.linkedin.com/in/nishtha-pant-4a8748268/) · [nishthapnt@gmail.com](mailto:nishthapnt@gmail.com)

<p align="center"><sub>made with ☕ and a desk lamp</sub></p>
