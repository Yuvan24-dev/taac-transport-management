import { NextResponse } from "next/server";
import { ZodError } from "zod";
export function apiError(error: unknown) {
  if (error instanceof ZodError)
    return NextResponse.json(
      {
        error: "Validation failed.",
        details: error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 },
    );
  const e = error as { code?: number; message?: string };
  if (e?.code === 11000)
    return NextResponse.json(
      { error: "A record with this unique value already exists." },
      { status: 409 },
    );
  console.error("API error:", error);
  return NextResponse.json(
    { error: "Unable to complete the request. Check your data and try again." },
    { status: 500 },
  );
}
