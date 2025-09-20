import { NextResponse } from "next/server";

const API_URL = process.env.BACKEND_URL;

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const res = await fetch(`${API_URL}/${params.id}`, { cache: "no-store" });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();

  const res = await fetch(`${API_URL}/${params.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const res = await fetch(`${API_URL}/${params.id}`, {
    method: "DELETE",
  });

  if (res.status === 204) {
    return NextResponse.json({ success: true });
  }

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
