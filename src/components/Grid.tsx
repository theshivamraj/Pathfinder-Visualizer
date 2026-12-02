// Grid.tsx
// Renders the interactive grid sized to fit the viewport, with pointer-based wall drawing and draggable start/end nodes.
import {
  MutableRefObject,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathfinding } from "../hooks/usePathfinding";
import { useTile } from "../hooks/useTile";
import { MAX_COLS, MAX_ROWS } from "../utils/constants";
import { createNewGrid, isRowColEqual, moveSpecialTile } from "../utils/helpers";
import { Tile } from "./Tile";

type DragMode = "wall" | "start" | "end" | null;

export function Grid({
  isVisualizationRunningRef,
}: {
  isVisualizationRunningRef: MutableRefObject<boolean>;
}) {
  const { grid, setGrid } = usePathfinding();
  const { startTile, setStartTile, endTile, setEndTile } = useTile();

  const gridRef = useRef(grid);
  gridRef.current = grid;
  const startTileRef = useRef(startTile);
  startTileRef.current = startTile;
  const endTileRef = useRef(endTile);
  endTileRef.current = endTile;

  const dragModeRef = useRef<DragMode>(null);
  const lastCellRef = useRef<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const [tileSize, setTileSize] = useState(14);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const nextSize = Math.max(
        4,
        Math.floor(Math.min(width / MAX_COLS, height / MAX_ROWS))
      );
      setTileSize(nextSize);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stopDragging = () => {
      dragModeRef.current = null;
      lastCellRef.current = null;
    };
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    return () => {
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, []);

  const handlePointerDown = useCallback(
    (row: number, col: number) => {
      if (isVisualizationRunningRef.current) return;

      lastCellRef.current = `${row}-${col}`;

      if (isRowColEqual(row, col, startTileRef.current)) {
        dragModeRef.current = "start";
        return;
      }

      if (isRowColEqual(row, col, endTileRef.current)) {
        dragModeRef.current = "end";
        return;
      }

      dragModeRef.current = "wall";
      setGrid(createNewGrid(gridRef.current, row, col));
    },
    [isVisualizationRunningRef, setGrid]
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const mode = dragModeRef.current;
      if (!mode || isVisualizationRunningRef.current) return;

      const target = document.elementFromPoint(e.clientX, e.clientY);
      const cell = target?.closest<HTMLElement>("[data-row][data-col]");
      if (!cell) return;

      const row = Number(cell.dataset.row);
      const col = Number(cell.dataset.col);
      if (Number.isNaN(row) || Number.isNaN(col)) return;

      const cellKey = `${row}-${col}`;
      if (lastCellRef.current === cellKey) return;
      lastCellRef.current = cellKey;

      if (mode === "start") {
        if (isRowColEqual(row, col, endTileRef.current)) return;
        const { grid: nextGrid, tile: nextStart } = moveSpecialTile(
          gridRef.current,
          startTileRef.current,
          row,
          col,
          "start"
        );
        setStartTile(nextStart);
        setGrid(nextGrid);
      } else if (mode === "end") {
        if (isRowColEqual(row, col, startTileRef.current)) return;
        const { grid: nextGrid, tile: nextEnd } = moveSpecialTile(
          gridRef.current,
          endTileRef.current,
          row,
          col,
          "end"
        );
        setEndTile(nextEnd);
        setGrid(nextGrid);
      } else if (mode === "wall") {
        if (
          isRowColEqual(row, col, startTileRef.current) ||
          isRowColEqual(row, col, endTileRef.current)
        ) {
          return;
        }
        setGrid(createNewGrid(gridRef.current, row, col));
      }
    },
    [isVisualizationRunningRef, setEndTile, setGrid, setStartTile]
  );

  return (
    <div
      ref={containerRef}
      className="flex-1 min-h-0 w-full flex items-center justify-center p-2 sm:p-4 overflow-hidden"
    >
      <div
        className="grid touch-none"
        style={{
          gridTemplateColumns: `repeat(${MAX_COLS}, ${tileSize}px)`,
          gridTemplateRows: `repeat(${MAX_ROWS}, ${tileSize}px)`,
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          if (dragModeRef.current === "wall") {
            lastCellRef.current = null;
          }
        }}
      >
        {grid.map((rowTiles) =>
          rowTiles.map((tile) => (
            <Tile
              key={`${tile.row}-${tile.col}`}
              row={tile.row}
              col={tile.col}
              isEnd={tile.isEnd}
              isStart={tile.isStart}
              isPath={tile.isPath}
              isTraversed={tile.isTraversed}
              isWall={tile.isWall}
              handlePointerDown={handlePointerDown}
            />
          ))
        )}
      </div>
    </div>
  );
}
