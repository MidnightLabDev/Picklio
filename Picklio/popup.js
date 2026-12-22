/*
 * Script for the Picklio popup. It lets users launch Quick Snap from the
 * toolbar and open settings.
 */

/* global chrome */

// Optional context: saved as you type and used by every Picklio request until cleared.
const contextEl = document.getElementById('context');
const tagEl = document.getElementById('ctx-tag');
const clearEl = document.getElementById('ctx-clear');

function showContextState() {
  const has = contextEl.value.trim().length > 0;
  tagEl.style.display = has ? 'inline-block' : 'none';
  clearEl.style.display = has ? 'inline-block' : 'none';
}

chrome.storage.local.get(['picklio_context'], (data) => {
  contextEl.value = (data && data.picklio_context) || '';
  showContextState();
});

contextEl.addEventListener('input', () => {
  chrome.storage.local.set({ picklio_context: contextEl.value });
  showContextState();
});

clearEl.addEventListener('click', () => {
  contextEl.value = '';
  chrome.storage.local.set({ picklio_context: '' });
  showContextState();
  contextEl.focus();
});

document.getElementById('quick-snap').addEventListener('click', async () => {
  // Make sure the latest typed context is saved before the snap starts.
  await chrome.storage.local.set({ picklio_context: contextEl.value });
  chrome.runtime.sendMessage({ type: 'toolbarQuickSnap' });
  window.close();
});

document.getElementById('open-options').addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});
