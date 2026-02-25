import type { ImageAdjustmentSchemaType } from '@/schemas/image-adjustment';

/**
 * Creates an SVG filter for shadows/highlights adjustment using component transfer
 * @param filterId - Unique ID for the filter
 * @param shadows - Shadow adjustment value (-100 to 100)
 * @param highlights - Highlight adjustment value (-100 to 100)
 * @returns SVG filter element
 */
const createToneFilter = (
  filterId: string,
  shadows: number,
  highlights: number
): SVGSVGElement => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('style', 'position: absolute; width: 0; height: 0;');

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const filter = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'filter'
  );
  filter.setAttribute('id', filterId);

  const componentTransfer = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'feComponentTransfer'
  );

  // Normalize values to 0-1 range
  const shadowIntensity = shadows / 100; // -1 to 1
  const highlightIntensity = highlights / 100; // -1 to 1

  // Create transfer function for RGB channels
  // We'll use a curve that affects dark tones (shadows) and bright tones (highlights) differently
  const createTransferFunction = (channel: string) => {
    const func = document.createElementNS(
      'http://www.w3.org/2000/svg',
      `feFunc${channel}`
    );
    func.setAttribute('type', 'table');

    // Create a lookup table with 11 points for smooth, accurate curves
    // More points = smoother gradients and better control
    const numPoints = 11;
    const points: number[] = [];

    for (let i = 0; i < numPoints; i++) {
      const inputValue = i / (numPoints - 1); // 0 to 1
      let outputValue = inputValue;

      // Apply shadow adjustment to darker tones (0-0.4 range, with falloff to 0.6)
      if (inputValue <= 0.6) {
        // Smooth curve for shadows: strongest effect on darkest pixels
        // Using a custom curve that's stronger in deep shadows
        const shadowWeight =
          inputValue <= 0.4
            ? (1 - inputValue / 0.4) ** 1.5 // Strong effect in deep shadows
            : (1 - (inputValue - 0.4) / 0.2) ** 2; // Gentle falloff to midtones

        outputValue += shadowIntensity * shadowWeight * 0.5;
      }

      // Apply highlight adjustment to brighter tones (0.4-1 range, with ramp from 0.4)
      if (inputValue >= 0.4) {
        // Smooth curve for highlights: strongest effect on brightest pixels
        const highlightWeight =
          inputValue >= 0.6
            ? ((inputValue - 0.6) / 0.4) ** 1.5 // Strong effect in bright highlights
            : ((inputValue - 0.4) / 0.2) ** 2; // Gentle ramp from midtones

        outputValue += highlightIntensity * highlightWeight * 0.5;
      }

      // Clamp to valid range [0, 1]
      points.push(Math.max(0, Math.min(1, outputValue)));
    }

    func.setAttribute('tableValues', points.join(' '));
    return func;
  };

  // Apply same transfer function to R, G, B channels
  componentTransfer.appendChild(createTransferFunction('R'));
  componentTransfer.appendChild(createTransferFunction('G'));
  componentTransfer.appendChild(createTransferFunction('B'));

  filter.appendChild(componentTransfer);
  defs.appendChild(filter);
  svg.appendChild(defs);

  return svg;
};

/**
 * Creates an SVG filter for temperature adjustment using color matrix
 * @param filterId - Unique ID for the filter
 * @param temperature - Temperature value (-100 to 100)
 * @returns SVG filter element
 */
const createTemperatureFilter = (
  filterId: string,
  temperature: number
): SVGSVGElement => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('style', 'position: absolute; width: 0; height: 0;');

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const filter = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'filter'
  );
  filter.setAttribute('id', filterId);

  const colorMatrix = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'feColorMatrix'
  );
  colorMatrix.setAttribute('type', 'matrix');

  const intensity = temperature / 100; // -1 to 1

  // Color matrix for temperature adjustment
  // Format: R G B A offset (for each channel)
  let matrix: number[][];

  if (temperature > 0) {
    // WARM: boost red, slight green boost, reduce blue
    const rBoost = 1 + intensity * 0.2;
    const gBoost = 1 + intensity * 0.1;
    const bReduce = 1 - intensity * 0.2;
    matrix = [
      [rBoost, 0, 0, 0, intensity * 0.05],
      [0, gBoost, 0, 0, intensity * 0.02],
      [0, 0, bReduce, 0, -intensity * 0.05],
      [0, 0, 0, 1, 0],
    ];
  } else {
    // COLD: boost blue, reduce red, slight green reduction
    const rReduce = 1 + intensity * 0.2; // intensity is negative, so this reduces
    const gReduce = 1 + intensity * 0.05;
    const bBoost = 1 - intensity * 0.2; // intensity is negative, so this boosts
    matrix = [
      [rReduce, 0, 0, 0, intensity * 0.05],
      [0, gReduce, 0, 0, intensity * 0.01],
      [0, 0, bBoost, 0, -intensity * 0.05],
      [0, 0, 0, 1, 0],
    ];
  }

  // Flatten matrix to space-separated string
  const matrixString = matrix.map((row) => row.join(' ')).join(' ');
  colorMatrix.setAttribute('values', matrixString);

  filter.appendChild(colorMatrix);
  defs.appendChild(filter);
  svg.appendChild(defs);

  return svg;
};

/**
 * Applies image filters to a canvas element using CSS filters
 * This approach is GPU-accelerated and much faster than pixel manipulation
 * @param canvas - The canvas element to render the filtered image
 * @param sourceImage - The source image to apply filters to
 * @param filters - The filter values to apply (range: -100 to 100 for each)
 */
export const applyFiltersToCanvas = (
  canvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement,
  filters: Partial<ImageAdjustmentSchemaType>
): void => {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  if (!sourceImage.complete || sourceImage.naturalWidth === 0) {
    return;
  }

  // Set canvas dimensions to match the source image's natural dimensions
  canvas.width = sourceImage.naturalWidth;
  canvas.height = sourceImage.naturalHeight;

  // Clear canvas before drawing
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Save context state
  ctx.save();

  // Build CSS filter string
  const cssFilters: string[] = [];

  // Exposure maps to brightness
  if (filters.EXPOSURE && filters.EXPOSURE !== 0) {
    const brightness = 100 + filters.EXPOSURE; // -100..100 -> 0..200
    cssFilters.push(`brightness(${brightness}%)`);
  }

  // Contrast
  if (filters.CONTRAST && filters.CONTRAST !== 0) {
    const contrast = 100 + filters.CONTRAST; // -100..100 -> 0..200
    cssFilters.push(`contrast(${contrast}%)`);
  }

  // Saturation
  if (filters.SATURATION && filters.SATURATION !== 0) {
    const saturate = 100 + filters.SATURATION; // -100..100 -> 0..200
    cssFilters.push(`saturate(${saturate}%)`);
  }

  // Tint
  if (filters.TINT && filters.TINT !== 0) {
    const hueRotate = filters.TINT * 0.5; // -100..100 -> -50..50 degrees
    cssFilters.push(`hue-rotate(${hueRotate}deg)`);
  }

  // Handle shadows and highlights with SVG filter for luminance-aware adjustments
  let toneFilterId: string | null = null;
  let toneSvg: SVGSVGElement | null = null;
  if (
    (filters.SHADOWS && filters.SHADOWS !== 0) ||
    (filters.HIGHLIGHTS && filters.HIGHLIGHTS !== 0)
  ) {
    toneFilterId = `tone-filter-${Date.now()}-${Math.random()}`;
    toneSvg = createToneFilter(
      toneFilterId,
      filters.SHADOWS ?? 0,
      filters.HIGHLIGHTS ?? 0
    );
    document.body.appendChild(toneSvg);
    cssFilters.push(`url(#${toneFilterId})`);
  }

  // Handle temperature with SVG filter for accurate color matrix transformation
  let tempFilterId: string | null = null;
  let tempSvg: SVGSVGElement | null = null;
  if (filters.TEMPERATURE && filters.TEMPERATURE !== 0) {
    tempFilterId = `temp-filter-${Date.now()}-${Math.random()}`;
    tempSvg = createTemperatureFilter(tempFilterId, filters.TEMPERATURE);
    document.body.appendChild(tempSvg);
    cssFilters.push(`url(#${tempFilterId})`);
  }

  // Apply CSS filters
  if (cssFilters.length > 0) {
    ctx.filter = cssFilters.join(' ');
  } else {
    ctx.filter = 'none';
  }

  // Draw the source image onto the canvas with filters applied
  ctx.drawImage(
    sourceImage,
    0,
    0,
    sourceImage.naturalWidth,
    sourceImage.naturalHeight
  );

  // Restore context state (this resets filter)
  ctx.restore();

  // Clean up SVG filters
  if (toneSvg && toneSvg.parentNode) {
    toneSvg.parentNode.removeChild(toneSvg);
  }
  if (tempSvg && tempSvg.parentNode) {
    tempSvg.parentNode.removeChild(tempSvg);
  }
};
