export interface Viewport {
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
}

export const createTransformations = (viewport: Viewport, width: number, height: number) => {
    const { xMin, xMax, yMin, yMax } = viewport;

    const toScreenX = (X: number) => ((X - xMin) / (xMax - xMin)) * width;
    const toScreenY = (Y: number) => height - ((Y - yMin) / (yMax - yMin)) * height;

    const toMathX = (screenX: number) => (screenX / width) * (xMax - xMin) + xMin;
    const toMathY = (screenY: number) => (yMax - yMin) * ( 1 - (screenY / height) ) + yMin;

    return { toScreenX, toScreenY, toMathX, toMathY };
}