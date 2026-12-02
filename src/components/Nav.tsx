import { MutableRefObject, useEffect, useRef, useState } from "react";
import { usePathfinding } from "../hooks/usePathfinding";
import { useSpeed } from "../hooks/useSpeed";
import { useTile } from "../hooks/useTile";
import { animatePath } from "../utils/animatePath";
import { MAZES, PATHFINDING_ALGORITHMS, SPEEDS } from "../utils/constants";
import { resetGrid } from "../utils/resetGrid";
import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import {
  PathfindingMetrics,
  runPathfindingAlgorithm,
} from "../utils/runPathfindingAlgorithm";
import { AlgorithmType, MazeType, SpeedType } from "../utils/types";
import { PlayButton } from "./PlayButton";
import { Select } from "./Select";

const LEGEND_ITEMS = [
  { label: "Start (drag)", color: "bg-green-500" },
  { label: "End (drag)", color: "bg-red-600" },
  { label: "Wall", color: "bg-gray-200" },
  { label: "Visited", color: "bg-cyan-500" },
  { label: "Path", color: "bg-green-600" },
];

export function Nav({
  isVisualizationRunningRef,
}: {
  isVisualizationRunningRef: MutableRefObject<boolean>;
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [metrics, setMetrics] = useState<PathfindingMetrics | null>(null);
  const cancelAnimationRef = useRef<(() => void) | null>(null);

  const {
    maze,
    setMaze,
    grid,
    setGrid,
    isGraphVisualized,
    setIsGraphVisualized,
    algorithm,
    setAlgorithm,
  } = usePathfinding();
  const { startTile, endTile } = useTile();
  const { speed, setSpeed } = useSpeed();

  useEffect(() => {
    return () => {
      cancelAnimationRef.current?.();
    };
  }, []);

  const handleGenerateMaze = (nextMaze: MazeType) => {
    setMetrics(null);
    if (nextMaze === "NONE") {
      setMaze(nextMaze);
      resetGrid({ grid, startTile, endTile });
      setIsGraphVisualized(false);
      return;
    }

    setMaze(nextMaze);
    setIsDisabled(true);
    runMazeAlgorithm({
      maze: nextMaze,
      grid,
      startTile,
      endTile,
      setIsDisabled,
      speed,
    });
    setGrid(grid.slice());
    setIsGraphVisualized(false);
  };

  const handlerRunVisualizer = () => {
    if (isRunning) {
      cancelAnimationRef.current?.();
      cancelAnimationRef.current = null;
      isVisualizationRunningRef.current = false;
      setIsRunning(false);
      setIsDisabled(false);
      setIsGraphVisualized(false);
      setMetrics(null);
      resetGrid({ grid: grid.slice(), startTile, endTile });
      return;
    }

    if (isGraphVisualized) {
      setIsGraphVisualized(false);
      setMetrics(null);
      resetGrid({ grid: grid.slice(), startTile, endTile });
      return;
    }

    const { traversedTiles, path, metrics: runMetrics } =
      runPathfindingAlgorithm({
        algorithm,
        grid,
        startTile,
        endTile,
      });

    setMetrics(runMetrics);
    setIsDisabled(true);
    setIsRunning(true);
    isVisualizationRunningRef.current = true;

    cancelAnimationRef.current = animatePath(
      traversedTiles,
      path,
      startTile,
      endTile,
      speed,
      () => {
        cancelAnimationRef.current = null;
        setGrid(grid.slice());
        setIsGraphVisualized(true);
        setIsRunning(false);
        setIsDisabled(false);
        isVisualizationRunningRef.current = false;
      }
    );
  };

  return (
    <div className="flex flex-col items-center justify-center border-b border-gray-800 sm:px-5 px-2">
      <div className="flex items-center lg:justify-between justify-center w-full max-w-5xl min-h-[4rem]">
        <h1 className="lg:flex hidden text-2xl font-semibold tracking-tight pl-1">
          Pathfinding Visualizer
        </h1>
        <div className="flex sm:items-end items-center justify-start sm:justify-between sm:flex-row flex-wrap gap-3 sm:py-2 py-3">
          <Select
            label="Maze"
            value={maze}
            options={MAZES}
            isDisabled={isDisabled}
            onChange={(e) => {
              handleGenerateMaze(e.target.value as MazeType);
            }}
          />
          <Select
            label="Graph"
            value={algorithm}
            isDisabled={isDisabled}
            options={PATHFINDING_ALGORITHMS}
            onChange={(e) => {
              setAlgorithm(e.target.value as AlgorithmType);
            }}
          />
          <Select
            label="Speed"
            value={speed}
            options={SPEEDS}
            isDisabled={isDisabled}
            onChange={(e) => {
              setSpeed(parseFloat(e.target.value) as SpeedType);
            }}
          />
          <PlayButton
            isDisabled={isDisabled}
            isRunning={isRunning}
            isGraphVisualized={isGraphVisualized}
            handlerRunVisualizer={handlerRunVisualizer}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 w-full max-w-5xl pb-2 text-xs text-gray-300">
        <div className="flex flex-wrap items-center gap-4">
          {LEGEND_ITEMS.map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span className={`inline-block w-3 h-3 rounded-sm ${item.color}`} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {metrics && (
          <div className="flex items-center gap-4 font-mono text-sky-300">
            <span>Visited: {metrics.visitedCount}</span>
            <span>
              Path: {metrics.pathLength > 0 ? metrics.pathLength : "No path"}
            </span>
            <span>Time: {metrics.timeMs} ms</span>
          </div>
        )}
      </div>
    </div>
  );
}
