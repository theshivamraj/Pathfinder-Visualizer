import {
  EXTENDED_SLEEP_TIME,
  PATH_TILE_STYLE,
  SLEEP_TIME,
  TRAVERSED_TILE_STYLE,
  getSpeedMultiplier,
} from "./constants";
import { isEqual } from "./helpers";
import { SpeedType, TileType } from "./types";

export const animatePath = (
  traversedTiles: TileType[],
  path: TileType[],
  startTile: TileType,
  endTile: TileType,
  speed: SpeedType,
  onComplete?: () => void
): (() => void) => {
  const timeouts: number[] = [];
  const speedMultiplier = getSpeedMultiplier(speed);
  const traversalStepMs = SLEEP_TIME * speedMultiplier;
  const pathStepMs = EXTENDED_SLEEP_TIME * speedMultiplier;
  const traversalDuration = traversalStepMs * traversedTiles.length;
  const totalDuration = traversalDuration + pathStepMs * path.length + 100;

  for (let i = 0; i < traversedTiles.length; i++) {
    const tile = traversedTiles[i];
    if (isEqual(tile, startTile) || isEqual(tile, endTile)) continue;

    const id = window.setTimeout(() => {
      const el = document.getElementById(`${tile.row}-${tile.col}`);
      if (el) {
        el.className = `${TRAVERSED_TILE_STYLE} animate-traversed`;
      }
    }, traversalStepMs * i);
    timeouts.push(id);
  }

  const pathTriggerId = window.setTimeout(() => {
    for (let i = 0; i < path.length; i++) {
      const tile = path[i];
      if (isEqual(tile, startTile) || isEqual(tile, endTile)) continue;

      const id = window.setTimeout(() => {
        const el = document.getElementById(`${tile.row}-${tile.col}`);
        if (el) {
          el.className = `${PATH_TILE_STYLE} animate-path`;
        }
      }, pathStepMs * i);
      timeouts.push(id);
    }
  }, traversalDuration);
  timeouts.push(pathTriggerId);

  if (onComplete) {
    const completeId = window.setTimeout(onComplete, totalDuration);
    timeouts.push(completeId);
  }

  return () => {
    for (let i = 0; i < timeouts.length; i++) {
      window.clearTimeout(timeouts[i]);
    }
  };
};
