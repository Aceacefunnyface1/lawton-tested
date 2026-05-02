import { promises as fs } from "node:fs";
import path from "node:path";

import { NextResponse } from "next/server";

type SignupRecord = {
  email: string;
  source: string;
  subscribedAt: string;
};

const signupsPath = path.join(
  process.cwd(),
  "src",
  "data",
  "newsletter-signups.json",
);

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function readSignups() {
  try {
    const file = await fs.readFile(signupsPath, "utf8");
    const parsed = JSON.parse(file) as SignupRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      email?: unknown;
      source?: unknown;
    };

    const email =
      typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
    const source =
      typeof payload.source === "string" ? payload.source.trim() : "unknown";

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { message: "Enter a valid email address." },
        { status: 400 },
      );
    }

    const signups = await readSignups();

    if (signups.some((signup) => signup.email === email)) {
      return NextResponse.json({
        message: "That email is already signed up.",
      });
    }

    const nextSignups = [
      ...signups,
      {
        email,
        source,
        subscribedAt: new Date().toISOString(),
      },
    ];

    await fs.mkdir(path.dirname(signupsPath), { recursive: true });
    await fs.writeFile(signupsPath, `${JSON.stringify(nextSignups, null, 2)}\n`);

    return NextResponse.json({
      message: "You’re in. Updates will land here first.",
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to save your signup right now." },
      { status: 500 },
    );
  }
}
