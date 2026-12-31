import type { MemberRole, PlatformRole } from "@prisma/client";

export function canAccessPlatform(
  userRole: PlatformRole,
  allowedRoles: readonly PlatformRole[]
): boolean {
  return allowedRoles.includes(userRole);
}

export function canAccessRestaurant(
  platformRole: PlatformRole,
  memberRole: MemberRole | null,
  allowedRoles: readonly MemberRole[]
): boolean {
  if (platformRole === "SUPER_ADMIN") return true;

  return memberRole !== null && allowedRoles.includes(memberRole);
}
