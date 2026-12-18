import contents from "../data/contents.js";

export const STORAGE_KEY = "wf-calendar-contents";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function loadLocalContents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return contents;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : contents;
  } catch {
    return contents;
  }
}

export function saveLocalContents(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    return;
  }
}

export async function getContents() {
  await delay(1500);
  return loadLocalContents();
}

export async function getContent(id) {
  await delay(1000);
  return loadLocalContents().find((item) => String(item.id) === String(id));
}