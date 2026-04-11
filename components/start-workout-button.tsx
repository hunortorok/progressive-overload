import { createWorkoutWithRedirect } from "@/lib/actions/createWorkoutWithRedirect";
import { Button } from "./ui/button";
import { IconPlus } from "@tabler/icons-react";

export default function StartWorkoutButton() {
  return (
    <form action={createWorkoutWithRedirect}>
      <Button type="submit" variant="outline" size="lg">
        <IconPlus size="16" strokeWidth={2} />
      </Button>
    </form>
  );
}
