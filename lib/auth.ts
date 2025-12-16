import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secret123";

export function signToken(payload: any) {
    const expireTime = Date.now() + 60 * 60 * 1000 * 24; // 1 days
    return jwt.sign(payload, SECRET, { expiresIn: expireTime });
}

export function verifyToken(token: string) {
    try {
        return jwt.verify(token, SECRET);
    } catch {
        return null;
    }
}
