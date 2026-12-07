# Gambling Blocker for Microsoft Edge

A Manifest V3 Microsoft Edge extension that redirects listed gambling sites to a pause screen. If you save a support person's email, the screen offers a check-in draft that you can review and send.

## Install in Microsoft Edge

1. Download or clone this repository. If you downloaded a ZIP, extract it.
2. In desktop Microsoft Edge, open `edge://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Open the extension from Edge's Extensions menu and select **Open settings**.
5. Click **Test the blocker** in settings. This uses a harmless example.com test address. Edge should show “This site is blocked.”
6. Add any extra domains you want blocked and optionally save a support person's email. Test the draft with your own address first.

## How it works

- Edge redirects top-level visits to the starter domains and any domains you add, including their subdomains. Review the starter list in Settings or edit `rules.json` in the source. Edge needs website access to apply redirects to custom domains.
- The support contact and custom rules stay in the browser profile. The extension has no server, analytics, or browsing history log. The email draft contains generic wording and leaves out the blocked URL.
- Email drafts use your configured email app. You send the message yourself. Automatic alerts, SMS, and device-wide app blocking are outside this version.
- The starter list is limited. Blocking applies to this Edge profile while the extension is enabled. For InPrivate, enable **Allow in InPrivate** in the extension's details and run the test from an InPrivate tab.

## Publish the source on GitHub

Create a public repository on GitHub. Extract the project and upload the **contents** of its folder so `README.md` and `manifest.json` sit at the repo root. Commit those files to the default branch. Public GitHub visibility and Microsoft Edge Add-ons distribution are separate steps.

No contact information or credentials are required in the source. For a public release, choose a license if you want to grant reuse rights.

