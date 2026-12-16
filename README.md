# Hynaty Technologies website

The company website of Hynaty Technologies Pvt Ltd, New Delhi. Five pages (Home, Services, Why choose us, About us, Contact us) and a 404 page. It is a static site built with [Astro](https://astro.build): no server, no database and no environment variables.

## Put it online with Vercel

1. In Vercel choose **Add New → Project**.
2. Import this repository.
3. Press **Deploy**. Astro is detected automatically, so leave every setting as it is.

When you connect your own domain, redeploy once. The sitemap, canonical links and share image then use the new address.

## Run it on your computer

You need Node 22.23.4 or newer.

```bash
npm install
npm run dev      # work on the site, with live reload
npm run build    # make the production files in dist/
npm run preview  # look at the production files
```

## Change something

| To change | Edit |
| --- | --- |
| Name, address, phone, WhatsApp number, email, menu | `src/data/site.ts` |
| The seven services with their tools, and the problems in the home page patch panel | `src/data/services.ts` |
| The questions on the contact page | `src/data/faq.ts` |
| Photographs, their descriptions and credits | `src/data/images.ts` and `src/assets/photos/` |
| Colours, type sizes, spacing | `src/styles/tokens.css` |
| The words on a page | the matching file in `src/pages/` |

**Swap a photograph:** save the new file over the old one in `src/assets/photos/` with the same name, then update its description (`alt`) and credit (`by`) in `src/data/images.ts`.

## The enquiry form

The form does not store or send anything itself. It writes the message and opens WhatsApp or the visitor's email app with the text filled in, and the visitor presses send there.

## Photographs and typefaces

All photographs come from [Unsplash](https://unsplash.com) under the [Unsplash licence](https://unsplash.com/license), which allows free commercial use. `src/data/images.ts` records the photographer and source of each one, and every page credits its photographers in the footer. The photographs do not show Hynaty's staff, clients or office.

Headings use Archivo by Omnibus-Type and text uses IBM Plex Sans by IBM. Both are under the SIL Open Font Licence and are served from this site.
