// @ts-check

/**
 * @typedef {import("../generated/api").CartValidationsGenerateRunInput} CartValidationsGenerateRunInput
 * @typedef {import("../generated/api").CartValidationsGenerateRunResult} CartValidationsGenerateRunResult
 */

/**
 * @param {CartValidationsGenerateRunInput} input
 * @returns {CartValidationsGenerateRunResult}
 */
export function cartValidationsGenerateRun(input) {
  console.log(input.cart.lines);

  const errors = [];

  // Loop over cart lines
  for (const line of input.cart.lines) {
    const blockCheckoutValue =
      line.merchandise?.product?.metafield?.value ?? "false";

    const product_title = line.merchandise?.product?.title ?? "Unknown Product";
    // Metafields come back as strings ("true"/"false"), so compare carefully
    if (blockCheckoutValue === "true") {
      errors.push({
        message: `The product "${product_title}" cannot be purchased.`,
        target: "$.cart.lines", // you can also make this more specific if needed
      });
    }
  }

  const operations = [
    {
      validationAdd: {
        errors,
      },
    },
  ];

  return { operations };
}
