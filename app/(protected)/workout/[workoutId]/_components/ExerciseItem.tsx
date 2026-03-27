import { Dispatch, SetStateAction } from "react";
import SetRow from "./SetRow";
import { Exercise, WorkoutAction } from "../types";
import { Dirty } from "./WorkoutForm";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { deleteExerciseAction } from "@/lib/actions/deleteExerciseAction";

export default function ExerciseItem({
  exercise,
  dispatch,
  setDirty,
}: {
  exercise: Exercise;
  dispatch: Dispatch<WorkoutAction>;
  setDirty: Dispatch<SetStateAction<Dirty>>;
}) {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row justify-between w-full">
        <input
          placeholder="Exercise Name"
          value={exercise.name}
          onChange={(e) => {
            dispatch({
              type: "UPDATE_EXERCISE_NAME",
              exerciseId: exercise.id,
              value: e.target.value,
            });
            setDirty((prev) => ({ ...prev, exercises: true }));
          }}
        />
        <Button
          type="button"
          variant="destructive"
          size="icon"
          onClick={() => {
            const confirmed = confirm(
              "You are about to delete this exercise...",
            );
            if (confirmed) {
              deleteExerciseAction(exercise.id);
              dispatch({
                type: "DELETE_EXERCISE",
                exerciseId: exercise.id,
              });
              setDirty((prev) => ({ ...prev, exercises: true }));
            }
          }}
        >
          <IconTrash />
        </Button>
      </CardHeader>
      <CardContent>
        {exercise.exercise_sets.map((set, index) => (
          <SetRow
            key={index}
            set={set}
            index={index}
            exerciseId={exercise.id}
            dispatch={dispatch}
            setDirty={setDirty}
          />
        ))}
      </CardContent>
      <CardFooter>
        <button
          onClick={() => {
            dispatch({
              type: "ADD_SET",
              exerciseId: exercise.id,
            });
            setDirty((prev) => ({ ...prev, exercises: true }));
          }}
        >
          <IconPlus />
        </button>
      </CardFooter>
    </Card>
  );
}
