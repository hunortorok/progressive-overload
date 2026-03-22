import { Dispatch } from "react";
import { Set, WorkoutAction } from "../types";

export default function SetRow({
  set,
  index,
  exerciseId,
  dispatch,
}: {
  set: Set;
  index: number;
  exerciseId: string;
  dispatch: Dispatch<WorkoutAction>;
}) {
  return (
    <div>
      <input
        type="number"
        placeholder="Reps"
        value={set.reps}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_SET",
            exerciseId,
            setIndex: index,
            field: "reps",
            value: Number(e.target.value),
          })
        }
      />

      <input
        type="number"
        placeholder="Weight"
        value={set.weight}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_SET",
            exerciseId,
            setIndex: index,
            field: "weight",
            value: Number(e.target.value),
          })
        }
      />
    </div>
  );
}
