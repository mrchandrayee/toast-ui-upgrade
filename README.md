# Toast UI Upgrade

A runnable HTML/CSS/JavaScript reconstruction of the uploaded 10.1-second video.

## Video reference
The screen shows:
- Heading: TOAST UI UPGRADE
- Subtitle: HTML | CSS
- Basic green toast: “Congratulation” / “Your action completed successfully”
- Upgrade label: “👇 UPGRADE TO THIS 👇”
- Premium green toast with circular check icon, the same message and close control
- Footer: “FOLLOW FOR MORE UI UPGRADES”

## Run locally
No dependencies or build tools are required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Included interactions
- Close/dismiss either toast using its × button.
- Reopen either toast with the demo buttons.
- Toast auto-dismisses after five seconds when reopened.
- Responsive layout and accessible button labels.

## Source-code fidelity
The video displays code-editor panels, but their text is too small to reliably read line by line. This project reconstructs the visible UI and its working interactions; it is not a byte-for-byte extraction of the original code. The notification is a front-end demo and is not connected to a real application event or notification service.
