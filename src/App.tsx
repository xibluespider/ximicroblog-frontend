import { Button } from "@/shadcn/components/ui/button";

function App() {
  const handleSendPingClick = async () => {
    console.log(`sending ping to ${import.meta.env.VITE_API_URL}`);
    try {
      const response = await fetch(import.meta.env.VITE_API_URL);
      const data = await response.json();
      if (!response.ok) {
        console.error(data?.message || "Something went wrong");
      }
      console.log(data);
    } catch (error) {
      console.log("Failed to send ping request");
      console.error(error);
    }
  };

  return (
    <div className="text-center text-[5rem]">
      <h1>Hello World</h1>
      <div className="flex flex-col w-fit space-y-3 m-auto">
        <Button size="lg">shadcn litmus test</Button>
        <Button size="lg" onClick={handleSendPingClick}>
          send ping request (response at console log)
        </Button>
      </div>
    </div>
  );
}

export default App;
