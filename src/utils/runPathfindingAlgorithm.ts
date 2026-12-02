import { aStar } from "../lib/algorithms/pathfinding/aStar";
import { bfs } from "../lib/algorithms/pathfinding/bfs";
import { dfs } from "../lib/algorithms/pathfinding/dfs";
import { dijkstra } from "../lib/algorithms/pathfinding/dijkstra";
import { AlgorithmType, GridType, TileType } from "./types";

export interface PathfindingMetrics {
  visitedCount: number;
  pathLength: number;
  timeMs: number;
}

export const runPathfindingAlgorithm = ({
  algorithm,
  grid,
  startTile,
  endTile,
}: {
  algorithm: AlgorithmType;
  grid: GridType;
  startTile: TileType;
  endTile: TileType;
}) => {
  const startTime = performance.now();

  let result: { traversedTiles: TileType[]; path: TileType[] };
  switch (algorithm) {
    case "BFS":
      result = bfs(grid, startTile, endTile);
      break;
    case "DFS":
      result = dfs(grid, startTile, endTile);
      break;
    case "DIJKSTRA":
      result = dijkstra(grid, startTile, endTile);
      break;
    case "A_STAR":
      result = aStar(grid, startTile, endTile);
      break;
    default:
      result = bfs(grid, startTile, endTile);
  }

  const timeMs = Number((performance.now() - startTime).toFixed(2));
  const metrics: PathfindingMetrics = {
    visitedCount: result.traversedTiles.length,
    pathLength: result.path.length,
    timeMs,
  };

  return { ...result, metrics };
};
