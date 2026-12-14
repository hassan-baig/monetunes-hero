# Monetunes hero

The hero section of [monetunes.com](https://www.monetunes.com), rebuilt with React, Vite, Tailwind CSS and Framer Motion.

**Live:** https://hassan-baig.github.io/monetunes-hero/

## Run locally

```bash
npm install
npm run dev
```

## Structure

```
src/
  data.js                  nav links, diagram nodes, society logos
  components/
    Header.jsx             sticky nav
    MenuButton.jsx         animated menu icon
    MobileMenu.jsx         menu for tablet and phone
    Hero.jsx               headline, copy and layout
    SearchForm.jsx         artist search
    NetworkDiagram.jsx     society network
    Connector.jsx          line and travelling pulse
    SocietyNode.jsx        society circle
    SocietyMarquee.jsx     scrolling logo strip
    layout.js              diagram sizes and timing
```

## Notes

- The diagram is laid out on a fixed 585×370 canvas and scaled as one piece, so it stays in proportion at every screen size.
- Pulses run from the Monetunes tile to each society, and the circle lights up when a pulse arrives.
- Animations respect the visitor's reduced motion setting.
- Phone hides the diagram, tablet stacks it under the copy, desktop shows them side by side.

Deployed to GitHub Pages with GitHub Actions on every push to `main`.
