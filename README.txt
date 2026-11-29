Wei Han Portfolio — Mobile Portrait & Past Designs Update

Changes:
- Centred the portrait on mobile.
- Removed the WH / 001 badge and portrait caption.
- Removed extra foreground scroll labels/markers while retaining the ambient background, grid and orbit artwork.
- Added a dedicated Past Designs section after the earlier game development projects.
- Moved Student Support Dashboard and H2...oh into that titled section.
- Added Past Designs navigation and chapter links.

Keep index.html, style.css, script.js and the assets folder together.
Open index.html in a browser to preview.


Latest update — Hao Ren Hao Shi volunteering:
- Added a Community Involvement entry under the Background section.
- Added the user's three group photos and a short event video.
- Recorded the user's contributions: carrying heavy food supplies to elderly residents' homes, packing food bags and helping with event logistics.
- Added responsive gallery styling for desktop and mobile.


Latest content update:
- Renamed the Context-Non project card title to "Game Jam".
- Updated portfolio positioning to describe Wei Han as a design-led full-stack developer.
- Emphasised UI/UX and visual design as strengths, while showing interest and experience in implementation, Git/GitHub workflows and backend development.
- Expanded the About section with EZGit as an example of a side project built collaboratively with a friend.


Latest update — source code links:
- Billsplitz case study now links to https://github.com/Z1STEA/BillSplitz
- EZGit case study now links to https://github.com/Z1STEA/EZgit
- Repository links appear inside the matching project case-study popups and open in a new tab.

Project-card update: Project number and year/status labels now sit in a dedicated row below each image, outside the image frame.

Navigation update:
- During the opening parallax chapter, the wordmark is centered and enlarged, with navigation links split around it.
- As the intro scroll progress passes 16%, the header animates back to its compact original left-aligned layout.
- On mobile, the centered desktop arrangement is disabled and the existing compact logo plus menu button is retained.

Navigation implementation note: The opening parallax chapter centers and enlarges the wordmark, with the first three and final four navigation links arranged on opposite sides. The same intro scroll-progress handler returns the header to its original compact layout after 16% progress. The mobile dropdown retains all seven navigation links in one menu.

Accessibility detail: Reduced-motion preference keeps the compact navigation instead of forcing the parallax-centered state.

Navigation overlap fix: The intro nav now reserves a dedicated central grid column for the wordmark. The first three links occupy the left columns and the remaining four links occupy the right columns; no link is placed underneath the logo.

Final intro-nav spacing adjustment: widened the central reserved area to 430px on desktop (300px on tablet) so the PROCESS link and other navigation labels cannot overlap the enlarged wordmark.

Bilingual identity update: Added 陈伟涵 beside TEO WEI HAN in the header wordmark, with a lime accent, and added it to the footer signature. The English name remains first and the existing role descriptor stays below.
