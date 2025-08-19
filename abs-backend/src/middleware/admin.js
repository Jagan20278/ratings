export function admin(req, res, next) {
  const key = req.header("X-Admin-Key");
  if (!key || key !== process.env.ADMIN_KEY) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}
