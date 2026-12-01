const error_handler = (err, req, res, next) => {
  console.error("Request error:", err);

  if (err.code === "ENOTFOUND" || err.code === "ECONNREFUSED" || err.code === "ETIMEDOUT") {
    return res.status(502).json({
      success: false,
      message: `Unable to reach external storage service (${err.hostname || err.code}). Check internet access and Cloudinary config.`
    });
  }

  if (err.http_code) {
    return res
      .status(err.http_code >= 400 && err.http_code < 600 ? err.http_code : 500)
      .json({
        success: false,
        message: err.message || "Cloudinary upload failed."
      });
  }

  if (err.name === "MulterError") {
    return res.status(400).json({
      success: false,
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Image must be 5 MB or smaller."
          : err.message
    });
  }

  if (err instanceof Error && err.message.startsWith("Only jpg")) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path}: ${err.value}`
    });
  }

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      message: messages.join(", ")
    });
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error." : err.message
  });
};

module.exports = { error_handler };
