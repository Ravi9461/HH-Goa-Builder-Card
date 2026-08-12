export function shareOnX() {
  const text =
    "Just created my HH Goa 2026 Builder Card! #FrameInGoa";

  const xUrl =
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;

  window.open(
    xUrl,
    "_blank",
    "noopener,noreferrer"
  );
}