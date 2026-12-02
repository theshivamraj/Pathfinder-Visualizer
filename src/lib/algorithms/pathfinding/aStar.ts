// aStar.ts
// Implements the A* pathfinding algorithm using a binary min-heap.
import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";
import { isEqual } from "../../../utils/helpers";
import { initFunctionCost, initHeuristicCost } from "../../../utils/heuristics";
import { MinHeap } from "../../../utils/minHeap";
import { GridType, TileType } from "../../../utils/types";

export const aStar = (
  grid: GridType,
  startTile: TileType,
  endTile: TileType
) => {
  const traversedTiles: TileType[] = [];
  const heuristicCost = initHeuristicCost(grid, endTile);
  const functionCost = initFunctionCost();
  const base = grid[startTile.row][startTile.col];
  base.distance = 0;
  functionCost[base.row][base.col] =
    base.distance + heuristicCost[base.row][base.col];

  const heap = new MinHeap<TileType>((a, b) => {
    const fDiff = functionCost[a.row][a.col] - functionCost[b.row][b.col];
    if (fDiff === 0) {
      return b.distance - a.distance;
    }
    return fDiff;
  });
  heap.push(base);

  while (!heap.isEmpty()) {
    const currentTile = heap.pop();
    if (!currentTile) break;
    if (currentTile.isWall || currentTile.isTraversed) continue;
    if (currentTile.distance === Infinity) break;

    currentTile.isTraversed = true;
    traversedTiles.push(currentTile);
    if (isEqual(currentTile, endTile)) break;

    const neighbors = getUntraversedNeighbors(grid, currentTile);
    for (let i = 0; i < neighbors.length; i += 1) {
      const neighbor = neighbors[i];
      const distanceToNeighbor = currentTile.distance + 1;
      if (distanceToNeighbor < neighbor.distance) {
        neighbor.distance = distanceToNeighbor;
        functionCost[neighbor.row][neighbor.col] =
          neighbor.distance + heuristicCost[neighbor.row][neighbor.col];
        neighbor.parent = currentTile;
        heap.push(neighbor);
      }
    }
  }

  const path: TileType[] = [];
  const target = grid[endTile.row][endTile.col];
  if (target.parent !== null || isEqual(target, startTile)) {
    let current: TileType | null = target;
    while (current !== null) {
      current.isPath = true;
      path.unshift(current);
      current = current.parent;
    }
  }

  return { traversedTiles, path };
};
