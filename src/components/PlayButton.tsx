import { MouseEventHandler } from "react";
import { BsFillPlayFill, BsFillStopFill } from "react-icons/bs";
import { GrPowerReset } from "react-icons/gr";

export function PlayButton({
  handlerRunVisualizer,
  isDisabled,
  isRunning,
  isGraphVisualized,
}: {
  isDisabled: boolean;
  isRunning: boolean;
  isGraphVisualized: boolean;
  handlerRunVisualizer: MouseEventHandler<HTMLButtonElement>;
}) {
  const title = isRunning
    ? "Stop & reset visualization"
    : isGraphVisualized
      ? "Reset grid"
      : "Run visualization";

  const colorClasses = isRunning
    ? "bg-rose-500 hover:bg-rose-600 focus:ring-rose-300"
    : "bg-green-500 hover:bg-green-600 focus:ring-green-300";

  return (
    <button
      type="button"
      disabled={isDisabled && !isRunning}
      onClick={handlerRunVisualizer}
      title={title}
      aria-label={title}
      className={`disabled:pointer-events-none disabled:opacity-50 transition ease-in rounded-full p-2.5 shadow-md border-none focus:outline-none focus:ring focus:ring-opacity-30 ${colorClasses}`}
    >
      {isRunning ? (
        <BsFillStopFill className="w-5 h-5" />
      ) : isGraphVisualized ? (
        <GrPowerReset className="w-5 h-5" />
      ) : (
        <BsFillPlayFill className="w-5 h-5" />
      )}
    </button>
  );
}
