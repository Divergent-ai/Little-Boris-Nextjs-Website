"use server";

import { redirect } from "next/navigation";
import {
  accessCodeIsValid,
  createMemberSession,
  destroyMemberSession,
} from "@/lib/auth";

export type LoginState = {
  error: string;
};

export async function loginAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const accessCode = String(formData.get("accessCode") ?? "");

  if (!accessCodeIsValid(accessCode)) {
    return { error: "That phrase is not on the guest list. Check it and try again." };
  }

  await createMemberSession();
  redirect("/members/clubhouse");
}

export async function logoutAction(): Promise<void> {
  await destroyMemberSession();
  redirect("/members");
}
