# Copyright and third-party rights

This repository contains application code, third-party software, anatomy models, educational text, images, animations and institutional marks with separate rights. This file does not grant a new license for the repository as a whole, assert that UMA owns undocumented material, or relicense another creator's work.

- Human Atlas source adaptations retain the MIT notice in `public/atlas/LICENSE.txt`.
- The official BodyParts3D 4.0 atlas retains the DBCLS attribution, CC BY 4.0 link and changes in `public/atlas/ATRIBUCION.md` and `ATTRIBUTION.md`.
- Dental Scope code, models and text retain the distinct licenses in `vendor/dental-scope/LICENSE` and `CREDITS.md`. In particular, its adapted anatomy and educational text retain their specified share-alike licenses. MIT code licensing does not override those asset licenses.
- EchoSuite original software and teaching overlays remain the author's work. `public/echo/ADAPTACION-UMA.md` records a permission claim; it is not the underlying author contract. Its media retain their individual credits and licenses.
- The "Anatomía en vivo" movement pages in `public/live-anatomy/` are copies of Nyxera Anatomy by Nyxera0x, rebranded, rethemed for UMA and translated to Spanish. The MIT notice from the `Nyxera0x/anatomy` repository is kept in `public/live-anatomy/LICENSE.txt`, as that license requires. Changes are recorded in `compliance/live-anatomy-source.md`. The lateral raise and fist pages are not in that repository and have no stated license (N02 in the rights register).
- Library licenses do not grant rights to the anatomy, motion data, medical artwork or UMA marks. Unverified grants remain unverified in `compliance/rights-register.json`.

Original installed-package notices and embedded Next.js notices are distributed at `public/third-party-notices/`. This conservative bundle includes development/optional packages; it is not an exact trace of a particular shipped server or container. Missing upstream notices and distribution-specific source obligations require review.

Do not apply blanket terms or technical restrictions that remove rights granted in CC or other open-licensed components. Do not interpret bibliographic links or a `free` reading flag as permission to copy a book or article. A valid prior open license requires evidence for that specific edition or asset.

Normal application builds retain the current visual experience. `npm run check:copyright:release` is a separate, deliberately strict evidence check; successful builds and corrected attribution do not themselves authorize public deployment or commercialization.
