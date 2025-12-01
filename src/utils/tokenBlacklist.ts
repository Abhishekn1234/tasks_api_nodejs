import redis from "../config/redis";

export async function blacklistToken(token: string, exp: number) {
  
  const ttl = exp - Math.floor(Date.now() / 1000);
  await redis.set(`blacklist:${token}`, "true", "EX", ttl);
}

export async function isTokenBlacklisted(token: string) {
  const result = await redis.get(`blacklist:${token}`);
  return result === "true";
}
