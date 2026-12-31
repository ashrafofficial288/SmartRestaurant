import { NextResponse } from "next/server";
import { authorizeRestaurantRole } from "@/lib/auth/authorization";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ restaurantId: string }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
    const { restaurantId } = await params;

    const result = await authorizeRestaurantRole(
      restaurantId,
      ["OWNER", "MANAGER", "STAFF", "KITCHEN"]
    );

    if (!result.authorized) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }

    return NextResponse.json({
      authorized: true,
      user: {
        id: result.user.id,
        name: result.user.name,
        email: result.user.email,
      },
      restaurantId,
      platformRole: result.user.platformRole,
      membershipRole: result.membership?.role ?? "SUPER_ADMIN",
    });
  } catch (error) {
    console.error("Restaurant authorization error:", error);

    return NextResponse.json(
      { error: "Authorization check failed." },
      { status: 500 }
    );
  }
}
