import { Button } from "@/shadcn/components/ui/button";
import { getToken, UserButton, useUser } from "@clerk/react";
import { Link } from "react-router";

export default function Home() {
  const { isLoaded, isSignedIn, user } = useUser();

  const handleRequest = async (endpoint: string) => {
    try {
      const response = await fetch(import.meta.env.VITE_API_URL + endpoint, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await getToken()}`,
        },
      });
      const data = await response.json();
      if (!response.ok) {
        console.error(data?.message || "Something went wrong");
        return;
      }
      console.log(data);
    } catch (error) {
      console.log("Failed to send request");
      console.error(error);
    }
  };

  if (!isLoaded || !isSignedIn) {
    return (
      <div className="h-screen w-screen flex justify-center items-center text-2xl">
        {!isLoaded && <div>loading...</div>}
        {isLoaded && !isSignedIn && (
          <div className="flex flex-col space-y-2">
            <div>you are signed out</div>
            <Button className="w-full" asChild>
              <Link to="/auth/sign-in">sign in</Link>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="text-4xl text-center h-screen w-screen flex flex-col justify-center items-center">
      <UserButton
        appearance={{
          elements: {
            userButtonAvatarBox: {
              width: "55px",
              height: "55px",
            },
          },
        }}
      />
      <p className="mt-3">hello, {user?.firstName}</p>
      <div className="flex flex-col w-fit my-10 m-auto space-y-2 ">
        <Button size="lg" onClick={() => handleRequest("/ping")}>
          send ping request (response at console log)
        </Button>
        <Button size="lg" onClick={() => handleRequest("/ping/whoami")}>
          send whoami request (response at console log)
        </Button>
      </div>
    </div>
  );
}
