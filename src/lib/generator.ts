export async function generateImage(prompt: string): Promise<string> {
  const url = "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to generate image");
  }

  const blob = await response.blob();
  return await blobToDataUrl(blob);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}
