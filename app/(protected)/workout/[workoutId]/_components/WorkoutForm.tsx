"use client";

import { useEffect, useReducer, useState } from "react";
import { workoutReducer, initialState } from "../workoutReducer";
import ExerciseItem from "./ExerciseItem";
import { WorkoutState } from "../types";
import { saveWorkoutAction } from "@/lib/actions/saveWorkoutAction";

export default function WorkoutForm({
  initialData,
  workoutId,
}: {
  initialData: any;
  workoutId: string;
}) {
  const dbState: WorkoutState = initialData
    ? {
        name: initialData.name,
        date: initialData.date,
        workout_exercises: initialData.workout_exercises.map(
          (exercise: any) => ({
            id: exercise.id,
            name: exercise.name,
            exercise_sets: exercise.exercise_sets.map((set: any) => ({
              id: set.id,
              reps: set.reps,
              weight: set.weight,
            })),
          }),
        ),
      }
    : initialState;

  const [state, dispatch] = useReducer(workoutReducer, dbState);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const timeout = setTimeout(() => {
      saveWorkoutAction(workoutId, state);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [state]);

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

      {state.workout_exercises.map((exercise) => (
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
