# Who am I?

ℓouis tomczyk.

Photonics engineer, PhD: fibre lasers, optical communications, software for the optics bench.

- **CV — Industry**: [English](public/cv/tomczyk_cv_business_en.pdf), [français](public/cv/tomczyk_cv_business_fr.pdf)
- **CV — Academic**: [English](public/cv/tomczyk_cv_academic_en.pdf), [français](public/cv/tomczyk_cv_academic_fr.pdf)

## Open science, open source

I publish applications, guides and ready-to-use tools, as open as possible: Apache 2.0, unless a repository says otherwise.
Written by directing AI coding agents.

- [Mordicus](https://github.com/luyi-louis/mordicus): Maths, physics, chemistry and engineering formulae up to master’s level: Android app and book, with a mock competitive exam as a game. Built from my preparatory-class notes, extended with AI.
- [Art in Pocket](https://github.com/luyi-louis/art-in-pocket): Pictures computed from equations: fractals, attractors, surfaces, tilings, waves. On an Android phone or in a browser, offline.
- [Conduite agentique](https://github.com/luyi-louis/conduite-agentique): A free book, in French, on working with coding agents: what to entrust to them, what they cost, how to check what they return.
- [TikZ drawing bank](https://github.com/luyi-louis/tikz-drawing-bank): More than 3,000 LaTeX drawings: optics, physics, electronics, mathematics.
- [Literature Search](https://github.com/luyi-louis/literature-search): One search field over all your PDFs, and six open services for the papers you lack. Local, no account.
- [Bluedot Import](https://github.com/luyi-louis/bluedot-import): Files the transcripts and summaries of a Bluedot account as ordinary Markdown notes, in the folders you choose. Interface in French.
- [Observatoire](https://github.com/luyi-louis/observatoire): Long histories of gold, silver, copper, oil and bitcoin, in one offline page.
- [Light in fibres](https://github.com/luyi-louis/fibre-simulators): Propagation, amplification and short pulses in one window; Python ports of nine open simulators, compared with exact solutions.
- [Lab in Pocket](https://github.com/luyi-louis/lab-in-pocket): Laboratory calculations on the phone, offline: conversions, Gaussian beams, fibres, pulses, lasers, nonlinear thresholds. Ready to be adapted to another field.

## The site

One page, in English and in French, that holds all of this and more. Next.js, React, Tailwind CSS.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

| Where | What |
|---|---|
| `src/content.json` | every text shown, in both languages |
| `src/lib/types.ts` | the shape of that content |
| `src/components/` | one component per section |
| `public/cv/` | the CVs, in PDF: industry and academic, in English and in French |
| `public/` | logos and screenshots |

This repository is generated from the site's working copy: a change made here by hand would be overwritten.

Code: Apache 2.0, see `LICENSE`. CVs, texts and images: © ℓouis tomczyk. Logos belong to their owners.
Fonts: licences beside them, in `src/app/fonts/`.
