/**
 * @description Used when missing required start-up parameters.
 */
export class MissingRequiredStartParamsError extends Error {
  constructor() {
    const message = `Missing namespace and/or service name while initializing MikroMetric!`;
    super(message);
    this.name = 'MissingRequiredStartParamsError';
  }
}

/**
 * @description Used when a string has non-ASCII characters.
 */
export class HasNonAsciiCharactersError extends Error {
  constructor() {
    const message = `String contains non-ASCII characters!`;
    super(message);
    this.name = 'HasNonAsciiCharactersError';
  }
}

/**
 * @description Used when no more items are allowed to be added to an array.
 */
export class CannotAddMoreItemsToArrayError extends Error {
  constructor(maximumLength: number) {
    const message = `Cannot add more than ${maximumLength} items to a single metric log!`;
    super(message);
    this.name = 'CannotAddMoreItemsToArrayError';
  }
}

/**
 * @description Used when a string is either too short or too long.
 */
export class LengthNotWithinBoundsError extends Error {
  constructor(maximumLength: number) {
    const message = `Value must be between 1-${maximumLength} characters!`;
    super(message);
    this.name = 'LengthNotWithinBoundsError';
  }
}

/**
 * @description Used when a reserved property key is used.
 */
export class ReservedPropertyKeyError extends Error {
  constructor(key: string) {
    const message = `Key "${key}" is reserved and cannot be used!`;
    super(message);
    this.name = 'ReservedPropertyKeyError';
  }
}
