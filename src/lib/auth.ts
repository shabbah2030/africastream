import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
const SECRET = process.env.AUTH_SECRET || "africastream-dev-secret-change-in-vercel";
export function hashPassword(pw: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(pw, salt, 64).toString("hex");
  return salt + ":" + hash;
}
export function verifyPassword(pw: string, stored: string) {
  const [salt, hash] = stored.split(":");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), crypto.scryptSync(pw, salt, 64));
}
function sign(data: string) { return crypto.createHmac("sha256", SECRET).update(data).digest("hex"); }
export function setSession(userId: string) {
  const payload = Buffer.from(JSON.stringify({ userId, exp: Date.now() + 7*24*3600*1000 })).toString("base64url");
  cookies().set("as_session", payload + "." + sign(payload), { httpOnly: true, path: "/", maxAge: 7*24*3600, sameSite: "lax" });
}
export function clearSession() { cookies().delete("as_session"); }
export async function currentUser() {
  const raw = cookies().get("as_session")?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || sign(payload) !== sig) return null;
  try {
    const { userId, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (Date.now() > exp) return null;
    return await prisma.user.findUnique({ where: { id: userId } });
  } catch { return null; }
}
