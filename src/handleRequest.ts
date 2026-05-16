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
      return {
        data: null,
        error: data?.error || "Something went wrong",
        success: false,
      };
    }

    return {
      data,
      error: null,
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: "Failed to send request",
      success: false,
    };
  }
}
