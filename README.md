# Kavish Gupta | Portfolio

My personal portfolio, built to show the things I work on: LLM applications, RAG pipelines, backend systems and a bit of competitive programming.

**Live:** [kavish-portfolio-navy.vercel.app](https://kavish-portfolio-navy.vercel.app/)

---

## What's on the site

- **About:** who I am, education, and my internship at Merlin Voice
- **Skills:** the tools I use day to day
- **Coding profiles:** LeetCode, CodeChef and more
- **Projects:**
  - [GitRAG](https://github.com/Kavisho-o/GitRAG): chat with any public GitHub repo using RAG
  - [AI-Inference-Gateway](https://github.com/Kavisho-o/AI-Inference-Gateway): multi-provider LLM routing with failover and cost tracking
  - [ZEPHYR](https://github.com/Kavisho-o/Z-Inference-Engine): explainable travel risk scoring with SHAP
- **Contact:** a working contact form

Responsive on desktop and mobile, with scroll animations throughout.

---

## Tech stack

| Technology | Used for |
|---|---|
| [React](https://react.dev/) + TypeScript | UI and components |
| [styled-components](https://styled-components.com/) | Styling |
| [AOS](https://michalsnik.github.io/aos/) and [Animate.css](https://animate.style/) | Scroll and entrance animations |
| [Formspree](https://formspree.io/) | Contact form backend |
| [Google reCAPTCHA](https://www.google.com/recaptcha/) | Spam protection |
| [Vercel](https://vercel.com/) | Hosting |

---

## Running it locally

```bash
git clone https://github.com/Kavisho-o/<your-repo-name>.git
cd <your-repo-name>
npm install --legacy-peer-deps
npm run start
```

Then open `http://localhost:3000`.

`--legacy-peer-deps` is needed because some older dependencies expect an older version of React.

### If something breaks

- **`react/jsx-runtime` not found:** run `npm install react@latest react-dom@latest`
- **`react-toastify` render error:** run `npm install react-toastify@9.1.3`
- **reCAPTCHA says "Invalid domain for site key":** add your domain in the [reCAPTCHA admin console](https://www.google.com/recaptcha/admin/) and use the matching site key

---

## Deploying

I host it on Vercel, but Netlify and GitHub Pages work too. After deploying:

1. Put your live domain in `public/sitemap.xml`
2. Add your own `google-site-verification` meta tag to `public/index.html` and submit the sitemap in Google Search Console
3. Use your own Formspree form ID in `Form.tsx`
4. Use a reCAPTCHA site key that's registered for your domain
5. Update the `og:` meta tags in `public/index.html` so link previews show your name and image

---

## Contact

- Email: kavi.g167@gmail.com
- LinkedIn: [linkedin.com/in/kavishgupta005](https://linkedin.com/in/kavishgupta005)
- GitHub: [github.com/Kavisho-o](https://github.com/Kavisho-o)

---
