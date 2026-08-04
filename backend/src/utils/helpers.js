export const createSuccessResponse = (message, data = null) => ({
  success: true,
  message,
  data,
});

export const createErrorResponse = (message, data = null) => ({
  success: false,
  message,
  data,
});
