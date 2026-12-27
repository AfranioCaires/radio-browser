const MIN_SIZE = 256
const SQUARE_TOLERANCE = 0.1

export function isFullBleed(width: number, height: number) {
  const isSquare = Math.abs(width - height) <= width * SQUARE_TOLERANCE
  return isSquare && width >= MIN_SIZE
}
