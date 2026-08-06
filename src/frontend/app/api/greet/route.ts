const DEFAULT_BACKEND_URL = "http://127.0.0.1:3000";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name") ?? "";

  const backendUrl = process.env.BACKEND_URL ?? DEFAULT_BACKEND_URL;
  const response = await fetch(
    `${backendUrl}/greet?name=${encodeURIComponent(name)}`,
  );
  const data = await response.json();

  return Response.json(data, { status: response.status });
}
