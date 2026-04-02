export type WorkoutState = {
  name: string;
  date: string;
  workout_exercises: WorkoutExercise[];
};

export type ExerciseSet = {
  id: string;
  reps: number;
  weight: number;
  unit: "Kg" | "Lbs" | "Bodyweight";
  order: number;
};

export type WorkoutExercise = {
  id: string;
  name: string;
  order: number;
  exercise_sets: ExerciseSet[];
};

export type WorkoutAction =
  | { type: "SET_NAME"; value: string }
  | { type: "SET_DATE"; value: string }
  | { type: "ADD_EXERCISE" }
  | { type: "UPDATE_EXERCISE_NAME"; exerciseId: string; value: string }
  | { type: "ADD_SET"; exerciseId: string }
  | {
      type: "UPDATE_SET";
      exerciseId: string;
      setIndex: number;
      field: "reps" | "weight";
      value: number;
    }
  | { type: "DELETE_EXERCISE"; exerciseId: string }
  | { type: "DELETE_SET"; exerciseId: string; setId: string };
