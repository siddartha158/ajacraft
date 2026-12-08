export const lines = (text) =>
  text.split("\n").map((l) => l.trim()).filter((l) => l !== "");

export const has = (value) => value.trim() !== "";

export const isNo = (value) => value.trim().toLowerCase() === "no";

export const toLink = (url) => {
  const clean = url.trim();
  if (clean === "") return "";
  return /^https?:\/\//i.test(clean) ? clean : "https://" + clean;
};
