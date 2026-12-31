import test from "node:test";
import assert from "node:assert/strict";
import {
  canAccessPlatform,
  canAccessRestaurant,
} from "../src/lib/auth/permissions";

test("SUPER_ADMIN can access platform administration", () => {
  assert.equal(
    canAccessPlatform("SUPER_ADMIN", ["SUPER_ADMIN"]),
    true
  );
});

test("Regular users cannot access platform administration", () => {
  assert.equal(
    canAccessPlatform("USER", ["SUPER_ADMIN"]),
    false
  );
});

test("SUPER_ADMIN can access any restaurant", () => {
  assert.equal(
    canAccessRestaurant("SUPER_ADMIN", null, ["OWNER"]),
    true
  );
});

test("OWNER can access owner-authorized resources", () => {
  assert.equal(
    canAccessRestaurant("USER", "OWNER", ["OWNER", "MANAGER"]),
    true
  );
});

test("STAFF cannot access owner-only resources", () => {
  assert.equal(
    canAccessRestaurant("USER", "STAFF", ["OWNER"]),
    false
  );
});

test("KITCHEN can access kitchen-authorized resources", () => {
  assert.equal(
    canAccessRestaurant("USER", "KITCHEN", ["KITCHEN"]),
    true
  );
});

test("MANAGER cannot access owner-only resources", () => {
  assert.equal(
    canAccessRestaurant("USER", "MANAGER", ["OWNER"]),
    false
  );
});

test("Users without membership cannot access restaurant resources", () => {
  assert.equal(
    canAccessRestaurant("USER", null, ["OWNER", "MANAGER"]),
    false
  );
});
