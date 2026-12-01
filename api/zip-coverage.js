const ROWS = [];
module.exports = (req, res) => {
  if (!ROWS.length) return res.status(503).json({ code: 503, message: "ZIP coverage data not loaded.", data: {} });
  const m = /zip_code\s*=\s*"?(\d{5})"?/.exec(String(req.query.filter || ""));
  const items = m ? ROWS.filter((r) => r.zip_code === m[1]) : ROWS;
  res.setHeader("Cache-Control", "s-maxage=3600");
  res.status(200).json({ page: 1, perPage: items.length || 1, totalItems: items.length, totalPages: 1, items });
};
