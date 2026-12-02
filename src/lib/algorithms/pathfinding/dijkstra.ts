// dijkstra.ts
// Implements Dijkstra's pathfinding algorithm using a binary min-heap.
import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";
import { isEqual } from "../../../utils/helpers";
import { MinHeap } from "../../../utils/minHeap";
import { GridType, TileType } from "../../../utils/types";

export const dijkstra = (
  grid: GridType,
  startTile: TileType,
  endTile: TileType
) => {
  const traversedTiles: TileType[] = [];
  const base = grid[startTile.row][startTile.col];
  base.distance = 0;

  const heap = new MinHeap<TileType>((a, b) => a.distance - b.distance);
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
      const nextDistance = currentTile.distance + 1;
      if (nextDistance < neighbor.distance) {
        neighbor.distance = nextDistance;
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
