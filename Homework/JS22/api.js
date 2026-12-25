const API_KEY = "9217cdc9-8938-4f83-b133-e979947b06ee";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });

    console.log(resp);

    if (!resp.ok) {
      throw new Error(`შეცდომა: ${resp.status} ${await resp.text()}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა getData ფუნქციაში", error);
  }
}
