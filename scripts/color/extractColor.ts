import { FastAverageColor } from "fast-average-color";

const fac = new FastAverageColor();

export async function extractColor(imageUrl: string) {
  if (!imageUrl) return { r: 0, g: 0, b: 0 };

  try {
    const color = await fac.getColorAsync(imageUrl);

    return {
      r: color.value[0],
      g: color.value[1],
      b: color.value[2],
    };
  } catch (e) {
    return { r: 0, g: 0, b: 0 };
  }
}
