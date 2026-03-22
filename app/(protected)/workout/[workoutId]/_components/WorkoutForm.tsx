"use client";

import { useReducer } from "react";
import { workoutReducer, initialState } from "../workoutReducer";
import ExerciseItem from "./ExerciseItem";

export default function WorkoutForm() {
  const [state, dispatch] = useReducer(workoutReducer, initialState);

  return (
    <div>
      <h1>Workout</h1>

      <input
        placeholder="Workout Name"
        value={state.name}
        onChange={(e) => dispatch({ type: "SET_NAME", value: e.target.value })}
      />

      <input
        type="date"
        value={state.date}
        onChange={(e) => dispatch({ type: "SET_DATE", value: e.target.value })}
      />

      {state.exercises.map((exercise) => (
        <ExerciseItem
          key={exercise.id}
          exercise={exercise}
          dispatch={dispatch}
        />
      ))}

      <button onClick={() => dispatch({ type: "ADD_EXERCISE" })}>
        + Exercise
      </button>
    </div>
  );
}
