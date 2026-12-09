# Personal Website

Welcome to the source code repository for my personal website! This repository contains all the code and assets used to build and maintain my personal website.

## Portfolio bijwerken via GitHub

Een project bestaat uit één map onder `public/images/projects/`. Alle tekst staat in
`post.md`. De foto's staan ernaast. Bewerk bestanden op een aparte branch en bekijk
de Netlify Deploy Preview van de pull request voordat je samenvoegt.

### Een post toevoegen

1. Kies in GitHub **Add file → Create new file**. Gebruik bijvoorbeeld
   `public/images/projects/stealthchanger/post.md` als bestandsnaam.
2. Plak het voorbeeld hieronder, vul de gegevens in en sla het op je branch op.
3. Upload op dezelfde branch de foto's naar dezelfde map via **Add file → Upload files**.
   Gebruik voor de omslagfoto precies de bestandsnaam die bij `cover` staat, inclusief hoofdletters.

```markdown
---
title: StealthChanger
categories: [3D printing]
cover: 01-frame.jpg
---

Hier komt je inleiding.

## Bouw en ontwerp

Hier kun je vertellen wat je hebt gemaakt en welke keuzes je hebt gemaakt.
```

De site maakt de WebP-miniatuur en galerij tijdens de build. JPG, JPEG, PNG en WebP
worden ondersteund. De omslag komt eerst, daarna volgen de foto's op bestandsnaam
in numerieke volgorde. Als je een selectie of andere volgorde wilt, voeg je
bijvoorbeeld `gallery: [03-detail.jpg, 02-test.jpg]` boven de tweede regel met
`---` toe. De bestaande projecten gebruiken zo'n selectie. Nieuwe categorieën
verschijnen vanzelf in het filter. Open een project en kopieer de URL om een directe link naar die post te delen. Optionele velden zijn `date`, `client`,
`technologies`, `industry` en `website`. Met bijvoorbeeld `updated: "2026-12-09"` zet je een bijgewerkte post op datum bovenaan.

### Cv vervangen

Upload je nieuwe PDF naar `public/cv/` onder de naam `stef-van-der-meer.pdf`
en vervang het bestaande bestand. Beide downloadknoppen gebruiken dezelfde
[vaste link](https://stefvdm.com/cv/stef-van-der-meer.pdf). De korte werkervaring
op de site staat afzonderlijk in `src/components/Resume.jsx`.

### Lokaal bekijken

Gebruik Node.js 22 LTS, voer `npm ci` uit en start met `npm start`.
Na aanpassingen aan een post of foto herstart je de ontwikkelserver om de
afbeeldingen en het projectoverzicht opnieuw te genereren. Met `npm run build`
maak je de productieversie in `build/`.

## Contributing

If you'd like to contribute to this project, please follow these guidelines:

1. Fork the repository on GitHub.

2. Clone your forked repository to your local machine.

3. Create a new branch for your feature or bug fix:

   ```bash
   git checkout -b feature/your-feature-name
   ```

4. Make your changes and test them thoroughly.

5. Commit your changes with a clear and concise commit message:

   ```bash
   git commit -m "Add your message here"
   ```

6. Push your changes to your forked repository:

   ```bash
   git push origin feature/your-feature-name
   ```

7. Create a pull request from your branch to the main repository.

8. Provide a clear and detailed description of your changes in the pull request.

9. Participate in the code review process if requested, addressing any feedback.

10. Once your pull request is approved, your changes will be merged into the main branch.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

---

Thank you for using this repository as the foundation for your personal website. If you have any questions or need assistance, feel free to reach out!