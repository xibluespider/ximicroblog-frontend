import { SignIn, SignUp } from "@clerk/react";

export default function Auth({ mode }: { mode: string }) {
  return (
    <div className="h-screen w-screen justify-center items-center flex">
      {mode === "sign-in" ? (
        <SignIn signUpUrl="/auth/sign-up" />
      ) : (
        <SignUp signInUrl="/auth/sign-in" />
      )}
    </div>
  );
}
