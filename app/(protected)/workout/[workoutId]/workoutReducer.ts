import { WorkoutState, WorkoutAction } from "./types";

export const initialState: WorkoutState = {
  name: "",
  date: "",
  workout_exercises: [],
};

export function workoutReducer(
  state: WorkoutState,
  action: WorkoutAction,
): WorkoutState {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.value };

    case "SET_DATE":
      return { ...state, date: action.value };

    case "ADD_EXERCISE":
      return {
        ...state,
        workout_exercises: [
          ...state.workout_exercises,
          {
            id: crypto.randomUUID(),
            name: "",
            order: state.workout_exercises.length,
            exercise_sets: [
              {
                id: crypto.randomUUID(),
                reps: 0,
                weight: 0,
                unit: "Kg",
                order: 0,
              },
            ],
          },
        ],
      };

    case "UPDATE_EXERCISE_NAME":
      return {
        ...state,
        workout_exercises: state.workout_exercises.map((ex) =>
          ex.id === action.exerciseId ? { ...ex, name: action.value } : ex,
        ),
      };

    case "ADD_SET":
      return {
        ...state,
        workout_exercises: state.workout_exercises.map((ex) =>
          ex.id === action.exerciseId
            ? {
                ...ex,
                exercise_sets: [
                  ...ex.exercise_sets,
                  {
                    id: crypto.randomUUID(),
                    reps: 0,
                    weight: 0,
                    unit: "Kg",
                    order: ex.exercise_sets.length,
                  },
                ],
              }
            : ex,
        ),
      };

    case "UPDATE_SET":
      return {
        ...state,
        workout_exercises: state.workout_exercises.map((ex) => {
          if (ex.id !== action.exerciseId) return ex;

          const updatedSets = ex.exercise_sets.map((set, i) =>
            i === action.setIndex
              ? { ...set, [action.field]: action.value }
              : set,
          );

          return { ...ex, exercise_sets: updatedSets };
        }),
      };

    case "DELETE_EXERCISE": {
      const filtered = state.workout_exercises.filter(
        (e) => e.id !== action.exerciseId,
      );

      return {
        ...state,
        workout_exercises: filtered.map((e, i) => ({
          ...e,
          order: i,
        })),
      };
    }

    case "DELETE_SET":
      return {
        ...state,
        workout_exercises: state.workout_exercises.map((ex) => {
          if (ex.id !== action.exerciseId) return ex;

          const filtered = ex.exercise_sets.filter(
            (s) => s.id !== action.setId,
          );

          return {
            ...ex,
            exercise_sets: filtered.map((s, i) => ({
              ...s,
              order: i,
            })),
          };
        }),
      };

    default:
      return state;
  }
}
