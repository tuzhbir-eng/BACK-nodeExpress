module.exports = (req, res, next) => {
  const { page = 1, results = 5 } = req.query;

  const initialPage = Number(page ?? 1);
  const initialResults = Number(results ?? 5);

  if (
    !Number.isInteger(initialPage) ||
    initialPage < 1 ||
    !Number.isInteger(initialResults) ||
    initialResults < 1
  ) {
    return next(createError(400, 'Invalid page or results'));
  }

  req.pagination = { page: initialPage, results: initialResults };
  next();
};
