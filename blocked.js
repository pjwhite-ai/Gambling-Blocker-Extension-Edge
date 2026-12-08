const checkIn = document.querySelector("#check-in");
const note = document.querySelector("#contact-note");

try {
  const { contact } = await chrome.storage.local.get("contact");
  if (contact) {
    const subject = encodeURIComponent("Could you check in with me?");
    const body = encodeURIComponent("Hey, I hit a gambling block and could use a check-in when you have a moment.");
    checkIn.href = `mailto:${encodeURIComponent(contact)}?subject=${subject}&body=${body}`;
    checkIn.hidden = false;
    note.textContent = "Your email app opens a draft for you to review and send.";
  } else {
    note.textContent = "You can add a support person in settings.";
  }
} catch {
  note.textContent = "Couldn’t load your support contact. Open settings to try again.";
}

document.querySelector("#close").addEventListener("click", async () => {
  try {
    const tab = await chrome.tabs.getCurrent();
    await chrome.tabs.remove(tab.id);
  } catch {
    note.textContent = "Use Edge’s close-tab button to leave this page.";
  }
});

