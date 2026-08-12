export function downloadImage(dataUrl, fileName = "HH-Goa-2026-Builder-Card.png") {
  if (!dataUrl) {
    return;
  }

  const link = document.createElement("a");

  link.href = dataUrl;
  link.download = fileName;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);
}