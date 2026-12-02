// Tile.tsx
// Represents a single tile in the grid. Handles rendering based on tile state and pointer events.
import { memo } from "react";
import {
  END_TILE_STYLE,
  MAX_ROWS,
  PATH_TILE_STYLE,
  START_TILE_STYLE,
  TILE_STYLE,
  TRAVERSED_TILE_STYLE,
  WALL_TILE_STYLE,
} from "../utils/constants";

interface PointerTileHandler {
  (row: number, col: number): void;
}

interface TileProps {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isTraversed: boolean;
  isWall: boolean;
  isPath: boolean;
  handlePointerDown: PointerTileHandler;
}

export const Tile = memo(function Tile({
  row,
  col,
  isStart,
  isEnd,
  isTraversed,
  isWall,
  isPath,
  handlePointerDown,
}: TileProps) {
  let tileStyle = TILE_STYLE;
  let cursorClass = "";

  if (isStart) {
    tileStyle = START_TILE_STYLE;
    cursorClass = " cursor-grab active:cursor-grabbing";
  } else if (isEnd) {
    tileStyle = END_TILE_STYLE;
    cursorClass = " cursor-grab active:cursor-grabbing";
  } else if (isWall) {
    tileStyle = WALL_TILE_STYLE;
  } else if (isPath) {
    tileStyle = PATH_TILE_STYLE;
  } else if (isTraversed) {
    tileStyle = TRAVERSED_TILE_STYLE;
  }

  const bottomBorder = row === MAX_ROWS - 1 ? " border-b" : "";
  const leftBorder = col === 0 ? " border-l" : "";

  return (
    <div
      className={`${tileStyle}${bottomBorder}${leftBorder}${cursorClass}`}
      id={`${row}-${col}`}
      data-row={row}
      data-col={col}
      onPointerDown={() => handlePointerDown(row, col)}
    />
  );
});
