import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";

import { tooMany } from "@/lib/rate-limit";

export const runtime = "nodejs";

const registrationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(12).max(128),
  restaurantName: z.string().trim().min(2).max(100),
});

export async function POST(request: Request) {
  const blocked = tooMany(request, "register", 5);
  if (blocked) return blocked;

  try {
    const body = await request.json();
    const validation = registrationSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid registration information.",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { name, email, password, restaurantName } = validation.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);

    const baseSlug = restaurantName
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "restaurant";

    const slug = `${baseSlug}-${randomBytes(3).toString("hex")}`;

    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          email,
          passwordHash,
          platformRole: "USER",
        },
        select: {
          id: true,
          name: true,
          email: true,
        },
      });

      const restaurant = await tx.restaurant.create({
        data: {
          name: restaurantName,
          slug,
          status: "PENDING",
        },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
        },
      });

      await tx.restaurantMember.create({
        data: {
          userId: user.id,
          restaurantId: restaurant.id,
          role: "OWNER",
        },
      });

      return { user, restaurant };
    });

    await createSession(result.user.id);

    return NextResponse.json(
      {
        message: "Registration successful.",
        user: result.user,
        restaurant: result.restaurant,
      },
      { status: 201 }
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "This email or restaurant identifier already exists." },
        { status: 409 }
      );
    }

    console.error("Registration error:", error);

    return NextResponse.json(
      { error: "Registration failed. Please try again." },
      { status: 500 }
    );
  }
}
