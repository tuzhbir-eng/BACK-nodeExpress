const yup = require('yup');

const NAME_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .matches(/^.{2,}$/, 'Must be at least 2 characters');

const BODY_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .matches(/^.{2,}$/, 'Must be at least 2 characters');

module.exports.CREATE_VALIDATION_SCHEMA = yup.object({
  name: NAME_VALIDATION_SCHEMA.required(),
  body: BODY_VALIDATION_SCHEMA.required(),
});

module.exports.UPDATE_VALIDATION_SCHEMA = yup.object({
  name: NAME_VALIDATION_SCHEMA,
  body: BODY_VALIDATION_SCHEMA,
});
