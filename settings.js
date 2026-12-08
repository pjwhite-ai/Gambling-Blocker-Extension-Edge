import { parseDomains } from "./domains.js";

const customRuleId = 1;
const domainsInput = document.querySelector("#domains");
const sitesButton = document.querySelector("#save-sites");
const contactInput = document.querySelector("#contact");
const contactButton = document.querySelector("#save-contact");
const sitesStatus = document.querySelector("#sites-status");
const contactStatus = document.querySelector("#contact-status");

async function loadSites() {
  try {
    const rules = await chrome.declarativeNetRequest.getDynamicRules();
    const custom = rules.find(rule => rule.id === customRuleId);
    domainsInput.value = (custom?.condition.requestDomains ?? []).join("\n");
    domainsInput.disabled = false;
    sitesButton.disabled = false;
  } catch {
    sitesStatus.textContent = "Couldn’t load your blocked sites. Reload settings to try again.";
  }
}

async function loadStarter() {
  const list = document.querySelector("#starter");
  try {
    const rules = await (await fetch(chrome.runtime.getURL("rules.json"))).json();
    for (const site of rules[0].condition.requestDomains) {
      const item = document.createElement("li");
      item.textContent = site;
      list.append(item);
    }
  } catch {
    const item = document.createElement("li");
    item.textContent = "Couldn’t display the starter list.";
    list.append(item);
  }
}

async function loadContact() {
  try {
    const { contact } = await chrome.storage.local.get("contact");
    contactInput.value = contact ?? "";
    contactInput.disabled = false;
    contactButton.disabled = false;
  } catch {
    contactStatus.textContent = "Couldn’t load your support contact. Reload settings to try again.";
  }
}

document.querySelector("#sites-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (sitesButton.disabled) return;
  let domains;
  try {
    domains = parseDomains(domainsInput.value);
  } catch (error) {
    sitesStatus.textContent = error.message;
    domainsInput.focus();
    return;
  }

  sitesButton.disabled = true;
  domainsInput.disabled = true;
  try {
    const addRules = domains.length ? [{
      id: customRuleId,
      priority: 1,
      action: { type: "redirect", redirect: { extensionPath: "/blocked.html" } },
      condition: { requestDomains: domains, resourceTypes: ["main_frame"] }
    }] : [];
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [customRuleId], addRules });
    domainsInput.value = domains.join("\n");
    sitesStatus.textContent = "Blocked sites saved.";
  } catch {
    sitesStatus.textContent = "Edge couldn’t save your changes. Your previous rules are still active.";
  } finally {
    sitesButton.disabled = false;
    domainsInput.disabled = false;
  }
});

document.querySelector("#contact-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (contactButton.disabled) return;
  contactButton.disabled = true;
  contactInput.disabled = true;
  try {
    const contact = contactInput.value.trim();
    if (contact) await chrome.storage.local.set({ contact });
    else await chrome.storage.local.remove("contact");
    contactStatus.textContent = contact ? "Support person saved." : "Support person removed.";
  } catch {
    contactStatus.textContent = "Couldn’t save your support contact. Try again.";
  } finally {
    contactButton.disabled = false;
    contactInput.disabled = false;
  }
});

void loadSites();
void loadStarter();
void loadContact();

