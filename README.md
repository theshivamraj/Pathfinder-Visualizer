# Pathfinding Visualizer

An interactive grid-based **Pathfinding & Maze Generation Visualizer** built with **React 18**, **TypeScript**, **Vite**, and **Tailwind CSS**. Watch classic graph traversal algorithms explore a 39×49 grid fitted to your viewport in real time, generate procedural mazes, drag start/end nodes, and draw custom obstacles.

### Preview

![Pathfinding Visualizer Grid](./docs/screenshots/grid.png)

![Pathfinding Visualizer A* on Binary Tree Maze](./docs/screenshots/astar-maze.png)

---

## What I Built

- **4 Pathfinding Algorithms (`src/lib/algorithms/pathfinding/`)**:
  - **Dijkstra's Algorithm (`dijkstra.ts`)**: Uses a binary min-heap (`src/utils/minHeap.ts`) to explore nodes by shortest cumulative distance (`O(E log V)`), guaranteeing the shortest path on uniform-cost grids.
  - **A\* Search (`aStar.ts`)**: Uses a binary min-heap and combines path cost `g(n)` with a Manhattan heuristic `h(n)` (`src/utils/heuristics.ts`) to guide search toward the target tile and break ties in favor of greater progress.
  - **Breadth-First Search (`bfs.ts`)**: Level-order traversal guaranteeing the shortest path in unweighted grids.
  - **Depth-First Search (`dfs.ts`)**: Explores as far as possible along each branch before backtracking.
- **2 Procedural Maze Generators (`src/lib/algorithms/maze/`)**:
  - **Binary Tree (`binaryTree.ts`)**: Carves passages across the grid after constructing outer borders (`constructBorder.ts`).
  - **Recursive Division (`recursiveDivision.ts`, `horizontalDivision.ts`, `verticalDivision.ts`)**: Recursively splits chambers with walls and randomized passageways.
- **Interactive Viewport-Fitted 39×49 Grid (`src/components/Grid.tsx`, `Tile.tsx`)**:
  - Dynamically computes square tile sizes via `ResizeObserver` so the entire 39×49 grid fits any screen without scrolling.
  - Pointer-event support (`onPointerDown`, `onPointerMove` with `elementFromPoint`, `touch-none`) for drawing walls and **dragging Start/End nodes** on both desktop and touch devices.
  - `React.memo` on `Tile` and stable `useCallback` handlers to minimize re-renders while dragging.
- **Cancellable Animation, Speed Controls & Metrics (`src/utils/animatePath.ts`, `src/components/Nav.tsx`)**:
  - Adjustable playback speeds (**Slow**, **Medium**, **Fast**) and staggered CSS animations (`animate-traversed`, `animate-path`) with a **Stop & Reset** button to cancel running visualizations mid-flight.
  - Color legend and post-traversal metrics bar (**Visited**, **Path**, and **Compute Time** in `ms`), with automatic grid cleanup when switching mazes.
- **State Architecture (`src/context/`, `src/hooks/`)**:
  - Separated state into `PathfindingContext`, `TileContext`, and `SpeedContext` with custom hooks (`usePathfinding`, `useTile`, `useSpeed`), plus a `useRef` lock (`isVisualizationRunningRef`) to prevent mid-animation edits or overlapping runs.

---

## What I Learnt

- **Graph Algorithms & Min-Heap Optimization**: Implementing Dijkstra, A\*, BFS, and DFS side by side—and upgrading priority queues from `Array.sort` (`O(V² log V)`) to a binary `MinHeap` with lazy deletion (`O(E log V)`)—highlighted how data structures, heuristics, and `parent` backtracking affect search space and speed.
- **Smooth Animations & Cancellation**: Animating `39 × 49 = 1,911` grid tiles via `setState` on every step would cause jank. Decoupling algorithm execution from staggered DOM updates in `animatePath.ts` (while tracking timeout IDs for clean mid-flight cancellation) keeps animations smooth and responsive.
- **Recursive Problem Solving**: Building Recursive Division mazes taught me how base cases, chamber parity, and alternating horizontal/vertical splits guarantee solvable mazes without blocking passages.
- **Concurrency Guards with `useRef`**: Using a mutable ref (`isVisualizationRunningRef`) rather than state for the running lock prevents stale closures during mouse-drag wall drawing and async `setTimeout` animations.
- **Modular TypeScript & Context Design**: Splitting `TileType` / `GridType` definitions, algorithm runners (`runPathfindingAlgorithm.ts`, `runMazeAlgorithm.ts`), and grid reset helpers (`resetGrid.ts`) kept UI components focused purely on rendering and user interaction.

---

## Project Structure

```text
src/
├── App.tsx
├── index.css
├── main.tsx
├── components/
│   ├── Grid.tsx
│   ├── Nav.tsx
│   ├── PlayButton.tsx
│   ├── Select.tsx
│   └── Tile.tsx
├── context/
│   ├── PathfindingContext.tsx
│   ├── SpeedContext.tsx
│   └── TileContext.tsx
├── hooks/
│   ├── usePathfinding.tsx
│   ├── useSpeed.tsx
│   └── useTile.tsx
├── lib/algorithms/
│   ├── maze/
│   │   ├── binaryTree.ts
│   │   ├── horizontalDivision.ts
│   │   ├── recursiveDivision.ts
│   │   └── verticalDivision.ts
│   └── pathfinding/
│       ├── aStar.ts
│       ├── bfs.ts
│       ├── dfs.ts
│       └── dijkstra.ts
└── utils/
    ├── animatePath.ts
    ├── constants.ts
    ├── constructBorder.ts
    ├── createWall.ts
    ├── destroyWall.ts
    ├── getUntraversedNeighbors.ts
    ├── helpers.ts
    ├── heuristics.ts
    ├── isInQueue.ts
    ├── minHeap.ts
    ├── resetGrid.ts
    ├── runMazeAlgorithm.ts
    ├── runPathfindingAlgorithm.ts
    └── types.ts
```

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS** + `tailwind-merge`
- **React Icons**
- **ESLint**

---

## Getting Started

**Prerequisites:** Node.js (v16 or newer)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.
3. Build for production:
   ```bash
   npm run build
   ```
