export const createModelNameForEvent = (
  modelName: string,
  prefix: string = '',
  separator: string = '_'
): string =>
  `${prefix}${prefix ? separator : ''}${modelName.toLowerCase().replace(/\s/g, separator)}`;
