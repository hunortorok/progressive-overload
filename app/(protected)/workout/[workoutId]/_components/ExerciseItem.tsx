import { Dispatch } from "react";
import SetRow from "./SetRow";
import { Exercise, WorkoutAction } from "../types";

export default function ExerciseItem({
  exercise,
  dispatch,
}: {
  exercise: Exercise;
  dispatch: Dispatch<WorkoutAction>;
}) {
  return (
    <div>
      <input
        placeholder="Exercise Name"
        value={exercise.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_EXERCISE_NAME",
            exerciseId: exercise.id,
            value: e.target.value,
          })
        }
      />

      {exercise.sets.map((set, index) => (
        <SetRow
          key={index}
          set={set}
          index={index}
          exerciseId={exercise.id}
          dispatch={dispatch}
        />
      ))}

      <button
        onClick={() =>
          dispatch({
            type: "ADD_SET",
            exerciseId: exercise.id,
          })
        }
      >
        + Set
      </button>
    </div>
  );
}
