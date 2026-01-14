/**
 * Validate required fields in request body
 */
export const validateBody = (fields = []) => {
  return (req, res, next) => {
    const missingFields = fields.filter(
      (field) => !req.body[field]
    );

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    next();
  };
};

/**
 * Validate MongoDB ObjectId
 */
export const validateObjectId = (paramName = "id") => {
  return (req, res, next) => {
    const id = req.params[paramName];

    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        message: `Invalid MongoDB ObjectId: ${paramName}`,
      });
    }

    next();
  };
};
