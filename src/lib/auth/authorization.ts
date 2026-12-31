import type { MemberRole, PlatformRole } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth/session";
import {
  canAccessPlatform,
  canAccessRestaurant,
} from "@/lib/auth/permissions";

type CurrentUser = NonNullable<
  Awaited<ReturnType<typeof getCurrentUser>>
>;

type Membership = CurrentUser["memberships"][number];

type AuthorizationResult =
  | {
      authorized: true;
      user: CurrentUser;
      membership: Membership | null;
    }
  | {
      authorized: false;
      status: 401 | 403;
      error: string;
    };

export async function authorizePlatformRole(
  allowedRoles: readonly PlatformRole[] = ["SUPER_ADMIN"]
): Promise<AuthorizationResult> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      authorized: false,
      status: 401,
      error: "Authentication required.",
    };
  }

  if (!canAccessPlatform(user.platformRole, allowedRoles)) {
    return {
      authorized: false,
      status: 403,
      error: "Platform access denied.",
    };
  }

  return {
    authorized: true,
    user,
    membership: null,
  };
}

export async function authorizeRestaurantRole(
  restaurantId: string,
  allowedRoles: readonly MemberRole[]
): Promise<AuthorizationResult> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      authorized: false,
      status: 401,
      error: "Authentication required.",
    };
  }

  if (user.platformRole === "SUPER_ADMIN") {
    return {
      authorized: true,
      user,
      membership: null,
    };
  }

  const membership = user.memberships.find(
    (item) => item.restaurantId === restaurantId
  );

  if (!membership) {
    return {
      authorized: false,
      status: 403,
      error: "You do not belong to this restaurant.",
    };
  }

  if (
    !canAccessRestaurant(
      user.platformRole,
      membership.role,
      allowedRoles
    )
  ) {
    return {
      authorized: false,
      status: 403,
      error: "Insufficient restaurant permissions.",
    };
  }

  return {
    authorized: true,
    user,
    membership,
  };
}
