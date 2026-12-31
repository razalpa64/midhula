import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const FILE = path.join(process.cwd(), "src/data/catalogue.json");

export async function GET() {
  const raw = await fs.readFile(FILE, "utf8");
  return NextResponse.json(JSON.parse(raw));
}

export async function PUT(req: Request) {
  const body = await req.json();
  if (!body || !Array.isArray(body.products) || !Array.isArray(body.categories)) {
    return NextResponse.json({ error: "Invalid catalogue" }, { status: 400 });
  }
  body.updatedAt = new Date().toISOString().slice(0, 10);
  await fs.writeFile(FILE, JSON.stringify(body, null, 2) + "\n");
  return NextResponse.json({ ok: true });
}
