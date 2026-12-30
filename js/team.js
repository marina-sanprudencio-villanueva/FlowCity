async function linkAvailableProfile(name) {
  const path = name.dataset.profile;
  let profile;
  let profileUrl;
  try {
    const response = await fetch(path);
    if (!response.ok) return;
    profile = new DOMParser().parseFromString(await response.text(), "text/html");
    profileUrl = response.url;
  } catch {
    return;
  }

  const link = document.createElement("a");
  link.href = path;
  link.textContent = name.textContent;
  const member = name.closest(".team-member");
  name.replaceWith(link);

  const photoPath = profile.querySelector("main img.photo[src]")?.getAttribute("src");
  if (!photoPath) return;
  let photoUrl;
  try {
    photoUrl = new URL(photoPath, profileUrl);
  } catch {
    return;
  }
  if (photoUrl.origin !== location.origin) return;

  const avatar = member.querySelector(".team-avatar");
  if (!avatar) return;
  const photo = document.createElement("img");
  photo.className = "team-portrait";
  photo.alt = "";
  photo.width = 64;
  photo.height = 64;
  photo.addEventListener("load", () => avatar.replaceWith(photo), { once: true });
  photo.src = photoUrl.href;
  member.prepend(photo);
}

if (location.protocol === "http:" || location.protocol === "https:") {
  document.querySelectorAll("[data-profile]").forEach(linkAvailableProfile);
}
