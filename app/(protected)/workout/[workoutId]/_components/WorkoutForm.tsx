"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import { workoutReducer, initialState } from "../workoutReducer";
import ExerciseItem from "./ExerciseItem";
import { WorkoutState } from "../types";
import { saveWorkoutMetaAction } from "@/lib/actions/saveWorkoutMetaAction";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { deleteWorkoutAction } from "@/lib/actions/deleteWorkoutAction";
import { IconTrash } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { saveWorkoutExercisesAction } from "@/lib/actions/saveWorkoutExercisesAction";

export type Dirty = {
  meta: boolean;
  exercises: boolean;
};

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
          (exercise: any, i: number) => ({
            id: exercise.id,
            name: exercise.name,
            order: exercise.order ?? i, // fallback if missing
            exercise_sets: exercise.exercise_sets.map(
              (set: any, j: number) => ({
                id: set.id,
                reps: set.reps,
                weight: set.weight,
                unit: set.unit || "Kg",
                order: set.order ?? j, // fallback if missing
              }),
            ),
          }),
        ),
      }
    : initialState;

  const [state, dispatch] = useReducer(workoutReducer, dbState);
  const [isReady, setIsReady] = useState(false);
  const [dirty, setDirty] = useState<Dirty>({ meta: false, exercises: false });
  const router = useRouter();

  const sortedExercises = useMemo(() => {
    return [...state.workout_exercises].sort((a, b) => a.order - b.order);
  }, [state.workout_exercises]);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (!state.name || !state.date) return;

    const timeout = setTimeout(() => {
      // saveWorkoutAction(workoutId, state);
      if (dirty.meta) {
        saveWorkoutMetaAction(workoutId, state);
        setDirty((prev) => ({ ...prev, meta: false }));
      }
      if (dirty.exercises) {
        saveWorkoutExercisesAction(workoutId, state);
        setDirty((prev) => ({ ...prev, exercises: false }));
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [state, isReady, dirty]);

  return (
    <Card className="w-full max-w-xl">
      <CardHeader className="flex flex-row">
        <input
          placeholder="Workout Name"
          value={state.name}
          onChange={(e) => {
            dispatch({ type: "SET_NAME", value: e.target.value });
            setDirty((prev) => ({ ...prev, meta: true }));
          }}
        />
        <input
          type="date"
          value={state.date}
          onChange={(e) => {
            dispatch({ type: "SET_DATE", value: e.target.value });
            setDirty((prev) => ({ ...prev, meta: true }));
          }}
        />
        <Button
          type="button"
          variant="destructive"
          size="icon"
          onClick={() => {
            const confirmed = confirm(
              "You are about to delete this workout...",
            );
            if (confirmed) {
              deleteWorkoutAction(workoutId);
            }
            router.replace("/workouts");
          }}
        >
          <IconTrash />
        </Button>
      </CardHeader>
      <CardContent>
        {sortedExercises.map((exercise) => (
          <ExerciseItem
            key={exercise.id}
            exercise={exercise}
            dispatch={dispatch}
            setDirty={setDirty}
          />
        ))}
      </CardContent>
      <CardFooter>
        <button
          onClick={() => {
            dispatch({ type: "ADD_EXERCISE" });
            setDirty((prev) => ({ ...prev, exercises: true }));
          }}
        >
          + Exercise
        </button>
      </CardFooter>
    </Card>
  );
}
