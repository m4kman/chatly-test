/**
 * Returns an array of key-value pairs from the given object, with the keys and values typed.
 *
 * @template T - The type of the object.
 * @param obj - The object to get the entries from.
 * @returns An array of key-value pairs, where each pair is a tuple containing a typed key of the object and the corresponding value.
 */
export const typedObjectEntries = <T extends object>(
  obj: T
): [keyof T, T[keyof T]][] => {
  return Object.entries(obj) as [keyof T, T[keyof T]][];
};

/**
 * Returns the keys of the given object as an array of the object's keys type.
 *
 * This function is a type-safe wrapper around `Object.keys` that ensures the returned keys
 * are typed correctly as keys of the provided object.
 *
 * @typeParam T - The type of the object.
 * @param obj - The object whose keys are to be returned.
 * @returns An array of the keys of the object, typed as `keyof T`.
 */
export const typedObjectKeys = <T extends object>(obj: T): (keyof T)[] => {
  return Object.keys(obj) as (keyof T)[];
};

/**
 * Returns the values of the given object as an array of the object's values type.
 * @typeParam T - The type of the object.
 * @param obj - The object whose values are to be returned.
 * @returns An array of the values of the object, typed as `T[keyof T]`.
 */
export const extractRequiredFields = <T, K extends keyof T>(
  obj: T,
  keys: K[]
): [{ [P in K]: T[P] }, boolean] => {
  const result = {} as { [P in K]: T[P] };
  let isPropertyMissing = false;
  keys.forEach((key) => {
    if (obj[key] == null) {
      isPropertyMissing = true;
    }
    result[key] = obj[key];
  });
  return [result, isPropertyMissing];
};
