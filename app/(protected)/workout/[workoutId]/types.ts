export type Set = {
  reps: number;
  weight: number;
};

export type Exercise = {
  id: string;
  name: string;
  sets: Set[];
};

export type WorkoutState = {
  name: string;
  date: string;
  exercises: Exercise[];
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
    };
