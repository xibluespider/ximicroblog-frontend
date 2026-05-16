import { Button } from "@/shadcn/components/ui/button";
import { getToken, UserButton, useUser } from "@clerk/react";
import { Link } from "react-router";
import handleRequest from "@/handleRequest";
import { toast } from "sonner";

export default function Home() {
  const { isLoaded, isSignedIn, user } = useUser();

  const handleRequestClick = async (endpoint: string) => {
    const token = await getToken();
    if (!token) return;
    toast("sending request");
    const response = await handleRequest(endpoint, token);
    if (response.success) {
      toast(() => <pre>{JSON.stringify(response.data, null, 2)}</pre>);
    } else {
      toast(response.error);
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
      <div className="flex flex-col m-10 space-y-2">
        <Button
          size="lg"
          className="text-lg p-3"
          onClick={() => handleRequestClick("/ping")}
        >
          send ping request
        </Button>
        <Button
          size="lg"
          className="text-lg p-3"
          onClick={() => handleRequestClick("/ping/whoami")}
        >
          send whoami request
        </Button>
      </div>
    </div>
  );
}
