export default async function handleRequest(endpoint: string, token: string) {
  try {
    const response = await fetch(import.meta.env.VITE_API_URL + endpoint, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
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
}
