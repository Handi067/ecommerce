const validate = (schema) => (req, res, next) => {
  const errors = [];
  Object.keys(schema).forEach((key) => {
    const rules = schema[key];
    const value = req.body[key];

    if (rules.required && !value) {
      errors.push(key + ' is required');
    }
    if (rules.type && typeof value !== rules.type && value !== undefined) {
      errors.push(key + ' must be a ' + rules.type);
    }
    if (rules.min && value?.length < rules.min) {
      errors.push(key + ' must be at least ' + rules.min + ' characters');
    }
    if (rules.pattern && value && !rules.pattern.test(value)) {
      errors.push(key + ' is invalid');
    }
  });

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation Error', errors });
  }
  next();
};

module.exports = { validate };
