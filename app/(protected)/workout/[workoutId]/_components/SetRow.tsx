"use client";
import { Dispatch, SetStateAction } from "react";
import { Set, WorkoutAction } from "../types";
import { Dirty } from "./WorkoutForm";
import { Button } from "@/components/ui/button";
import { IconTrash } from "@tabler/icons-react";
import { deleteSetAction } from "@/lib/actions/deleteSetAction";

export default function SetRow({
  set,
  index,
  exerciseId,
  dispatch,
  setDirty,
}: {
  set: Set;
  index: number;
  exerciseId: string;
  dispatch: Dispatch<WorkoutAction>;
  setDirty: Dispatch<SetStateAction<Dirty>>;
}) {
  return (
    <div className="flex flex-row items-center space-x-2">
      <input
        className="w-48"
        type="number"
        placeholder="Reps"
        value={set.reps}
        onChange={(e) => {
          dispatch({
            type: "UPDATE_SET",
            exerciseId,
            setIndex: index,
            field: "reps",
            value: Number(e.target.value),
          });
          setDirty((prev) => ({ ...prev, exercises: true }));
        }}
      />

      <input
        className="w-48"
        type="number"
        placeholder="Weight"
        value={set.weight}
        onChange={(e) => {
          dispatch({
            type: "UPDATE_SET",
            exerciseId,
            setIndex: index,
            field: "weight",
            value: Number(e.target.value),
          });
          setDirty((prev) => ({ ...prev, exercises: true }));
        }}
        min={0}
      />
      <span>{set.unit}</span>
      <Button
        type="button"
        variant="destructive"
        size="icon"
        onClick={() => {
          const confirmed = confirm("You are about to delete this set...");
          if (confirmed) {
            deleteSetAction(set.id);
            dispatch({
              type: "DELETE_SET",
              exerciseId,
              setId: set.id,
            });
            setDirty((prev) => ({ ...prev, exercises: true }));
          }
        }}
      >
        <IconTrash />
      </Button>
    </div>
  );
}
