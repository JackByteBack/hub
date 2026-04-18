# Implementation Plan - Syncing Navigation JSON

The user has manually updated the static HTML links in the navigation bar to point to new URLs (TCET Mumbai institutional pages, GitHub, etc.). However, the global navigation script re-renders the menu from a JSON block (`__ACGH_DATA__`), which currently contains outdated URLs and labels. This plan will synchronize the JSON data with the user's intended state.

## Proposed Changes

### [debug.json](file:///Users/jack_obito/Desktop/finally%20hub/debug.json) [MODIFY]
- Update all navigation link entries with the correct names, text labels, and URLs.
- Clean up any trailing spaces in names/texts (e.g., "Results ").
- Ensure the "bag" (shopping bag) is removed.
- Use the recently added Cloudinary SVG logo for the Home item.

### [index.html](file:///Users/jack_obito/Desktop/finally%20hub/index.html) [MODIFY]
- Update the `<script id="__ACGH_DATA__">` block with the fixed JSON from `debug.json`.

### [ours about.html](file:///Users/jack_obito/Desktop/finally%20hub/ours%20about.html) [MODIFY]
- Update the `<script id="__ACGH_DATA__">` block with the fixed JSON from `debug.json`.

## Navigation Mapping

| Name in JSON | Display Text | Target URL |
| :--- | :--- | :--- |
| apple | TCET Hub | index.html |
| Notice | Notice | https://www.tcetmumbai.in/examnotification.html |
| Results | Results | https://www.tcetmumbai.in/result.html |
| TSDW | TSDW | https://www.tcetmumbai.in/studentActivities.html |
| E-Resources | E-Resources | https://www.tcetmumbai.in/E-resources.html |
| Developer | Developer | https://github.com/JackByteBack |
| ALRC | ALRC | https://www.tcetmumbai.in/aboutLRC.html |
| Erp | Erp | http://erp.tcetmumbai.in |
| Contact | Contact | https://www.tcetmumbai.in/contact.html |
| Accessories | TEG | https://www.thakureducation.org |
| About | About | https://www.tcetmumbai.in/about-us.html |

## Verification Plan

### Automated Verification
- Run a Python validation script to ensure the JSON parses correctly in all files.
- Verify that the URLs in the JSON match the requested institutional endpoints.

### Manual Verification
- The user can verify that clicking the navigation items now leads to the correct pages without being reverted by the JavaScript renderer.
