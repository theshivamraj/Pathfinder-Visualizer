# Pathfinding Visualizer

An interactive grid-based **Pathfinding & Maze Generation Visualizer** built with **React 18**, **TypeScript**, **Vite**, and **Tailwind CSS**. Watch classic graph traversal algorithms explore a 39×49 grid in real time, generate procedural mazes, and draw custom obstacles.

---

## What I Built

- **4 Pathfinding Algorithms (`src/lib/algorithms/pathfinding/`)**:
  - **Dijkstra's Algorithm (`dijkstra.ts`)**: Explores nodes by shortest cumulative distance from the start tile, guaranteeing the shortest path on unweighted/uniform-cost grids.
  - **A\* Search (`aStar.ts`)**: Combines path cost `g(n)` with a heuristic `h(n)` (`src/utils/heuristics.ts`) to guide search toward the target tile and break ties in favor of greater progress.
  - **Breadth-First Search (`bfs.ts`)**: Level-order traversal guaranteeing the shortest path in unweighted grids.
  - **Depth-First Search (`dfs.ts`)**: Explores as far as possible along each branch before backtracking.
- **2 Procedural Maze Generators (`src/lib/algorithms/maze/`)**:
  - **Binary Tree (`binaryTree.ts`)**: Carves passages across the grid after constructing outer borders (`constructBorder.ts`).
  - **Recursive Division (`recursiveDivision.ts`, `horizontalDivision.ts`, `verticalDivision.ts`)**: Recursively splits chambers with walls and randomized passageways.
- **Interactive 39×49 Grid (`src/components/Grid.tsx`, `Tile.tsx`)**:
  - Click and drag to place/remove walls, with start (`[1, 1]`) and end (`[37, 47]`) tiles protected from accidental overwriting.
  - Responsive tile sizing across breakpoints (`7px` to `17px`) using `tailwind-merge`.
- **Animation & Speed Controls (`src/utils/animatePath.ts`, `src/components/Nav.tsx`)**:
  - Adjustable playback speeds (**Slow**, **Medium**, **Fast**) and staggered CSS animations (`animate-traversed`, `animate-path`) for visited nodes followed by the reconstructed shortest path.
- **State Architecture (`src/context/`, `src/hooks/`)**:
  - Separated state into `PathfindingContext`, `TileContext`, and `SpeedContext` with custom hooks (`usePathfinding`, `useTile`, `useSpeed`), plus a `useRef` lock (`isVisualizationRunningRef`) to prevent mid-animation edits or overlapping runs.

---

## What I Learnt

- **Graph Algorithms & Heuristics in Practice**: Implementing Dijkstra, A\*, BFS, and DFS side by side highlighted how priority-based cost (`g(n) + h(n)`), tie-breaking, and `parent` pointer backtracking affect both search space and path optimality.
- **Smooth Animations Without React Re-render Overhead**: Animating hundreds of `39 × 49 = 1,911` grid tiles via `setState` on every step would cause jank. Decoupling the algorithm run (which computes `traversedTiles` and `path` upfront) from staggered DOM class updates in `animatePath.ts` keeps animations smooth.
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
