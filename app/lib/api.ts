// Sends JSON to one of our API routes. Every route answers { ok, message }.
export async function postJson(url: string, body: object): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch {
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
