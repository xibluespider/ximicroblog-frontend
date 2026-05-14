import { Button } from "@/shadcn/components/ui/button";
import { getToken, UserButton } from "@clerk/react";

export default function Home() {
  const handleRequest = async (endpoint: string) => {
    console.log(
      `sending request to ${import.meta.env.VITE_API_URL + endpoint}`,
    );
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
  return (
    <div className="text-4xl text-center">
      <h1>welcome to home page</h1>
      <div className="flex flex-col w-fit my-10 m-auto space-y-2 justify-center items-center">
        <UserButton />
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
