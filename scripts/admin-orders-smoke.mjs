/**
 * Smoke test: login as admin, GET /api/orders
 * Run: node scripts/admin-orders-smoke.mjs
 */
import "dotenv/config";
import mongoose from "mongoose";
import { User } from "../src/models/user.model.js";

const BASE = process.env.API_BASE || "http://127.0.0.1:3000/api";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "123456";

async function ensureAdmin() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) {
    console.log("No MONGODB_URI in .env — skip DB ensure, try login only.");
    return;
  }
  await mongoose.connect(uri);
  let user = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (!user) {
    user = new User({
      name: "Admin",
      email: ADMIN_EMAIL.toLowerCase(),
      password: ADMIN_PASSWORD,
      userRole: "admin"
    });
    await user.save();
    console.log("Created admin user:", ADMIN_EMAIL);
  } else if (user.userRole !== "admin") {
    user.userRole = "admin";
    await user.save();
    console.log("Updated role to admin:", ADMIN_EMAIL);
  } else {
    console.log("Admin user OK:", ADMIN_EMAIL);
  }
  await mongoose.disconnect();
}

async function login() {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Login ${res.status}: ${JSON.stringify(data)}`);
  }
  if (!data.token) throw new Error("No token in login response");
  return data.token;
}

async function getOrders(token) {
  const res = await fetch(`${BASE}/orders`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function main() {
  try {
    await ensureAdmin();
  } catch (e) {
    console.warn("ensureAdmin:", e.message);
  }

  const token = await login();
  console.log("Login OK, token length:", token.length);

  const { status, data } = await getOrders(token);
  console.log("GET /orders status:", status);
  console.log(JSON.stringify(data, null, 2));

  if (status !== 200) {
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
