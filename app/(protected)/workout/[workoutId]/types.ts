export type Set = {
  id: string;
  reps: number;
  weight: number;
  unit: "Kg" | "Lbs" | "Bodyweight";
};

export type Exercise = {
  id: string;
  name: string;
  exercise_sets: Set[];
};

export type WorkoutState = {
  name: string;
  date: string;
  workout_exercises: Exercise[];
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
