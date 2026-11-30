export const nameRules = {
  required: 'Please enter your name',
  minLength: { value: 3, message: 'Name must be at least 3 characters' },
};

export const phoneRules = {
  required: 'Please enter your phone number',
  pattern: {
    value: /^[6-9]\d{9}$/,
    message: 'Enter a valid 10-digit Indian mobile number',
  },
};

export const emailRules = {
  required: 'Please enter your email',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter a valid email address',
  },
};

export const requiredRule = (label) => ({ required: `${label} is required` });
