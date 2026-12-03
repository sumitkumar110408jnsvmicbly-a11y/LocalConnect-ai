const { app, connectDatabase } = require("../Server/server");

let databaseConnection;

module.exports = async function handler(req, res) {
  try {
    databaseConnection ||= connectDatabase();
    await databaseConnection;

    req.url = req.url.replace(/^\/api/, "") || "/";
    return app(req, res);
  } catch (error) {
    console.error("Vercel API error:", error);
    return res.status(500).json({
      success: false,
      message: "Backend service is unavailable.",
    });
  }
};
