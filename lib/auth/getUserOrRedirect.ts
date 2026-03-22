import { redirect } from "next/navigation";
import getAuthUser from "./getAuthUser";

export async function getUserOrRedirect() {
  const { user } = await getAuthUser();

  if (!user) {
    redirect("/auth/login");
  }

  return user;
}
