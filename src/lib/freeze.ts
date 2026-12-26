/**
 * Copy an element exactly as it looks now, scroll position included, so it can
 * stay on screen after React has replaced the original.
 */
export function freeze(source: HTMLElement): HTMLElement {
  const copy = source.cloneNode(true) as HTMLElement;
  copy.style.clipPath = "";

  // A cloned video restarts blank, so swap in a still of the current frame.
  const videos = source.querySelectorAll("video");
  copy.querySelectorAll("video").forEach((video, index) => {
    const original = videos[index];
    if (!original.videoWidth) return;
    const still = document.createElement("canvas");
    still.width = original.videoWidth;
    still.height = original.videoHeight;
    still.getContext("2d")?.drawImage(original, 0, 0);
    still.className = original.className;
    video.replaceWith(still);
  });
  copy.querySelectorAll("img").forEach((image) => {
    image.loading = "eager";
    image.decoding = "sync";
  });
  [copy, ...copy.querySelectorAll("[id]")].forEach((element) => element.removeAttribute("id"));

  // Two layers: the outer one is scaled and anchors fixed elements, the inner one scrolls.
  const scroller = document.createElement("div");
  scroller.style.cssText = "position:absolute;inset:0;overflow:hidden";
  scroller.append(copy);
  const frame = document.createElement("div");
  frame.dataset.ghost = "";
  frame.style.cssText =
    "position:absolute;inset:0;overflow:hidden;background:var(--color-paper);transform:translateZ(0)";
  frame.append(scroller);

  const top = window.scrollY;
  const inner = [...source.querySelectorAll<HTMLElement>("[data-rail]")].map((rail) => rail.scrollTop);
  // Scroll offsets only apply once the copy is in the document.
  queueMicrotask(() => {
    scroller.scrollTo({ top, behavior: "instant" });
    copy.querySelectorAll<HTMLElement>("[data-rail]").forEach((rail, index) => {
      rail.scrollTo({ top: inner[index], behavior: "instant" });
    });
  });
  return frame;
}
