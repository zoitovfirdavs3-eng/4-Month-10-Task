const { globalError, ClientError } = require("shokhijakhon-error-handler");

module.exports = (req, res, next) => {
  try {
    let newTodo = req.body;
    if (!newTodo.title) throw new ClientError(`Title is required`, 400);
    if (!newTodo.description)
      throw new ClientError(`Description is required`, 400);
    next();
  } catch (err) {
    return globalError(err, res);
  }
};
