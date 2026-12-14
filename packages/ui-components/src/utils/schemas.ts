export type LoginFormValues = { username: string; password: string };
export type AddUserFormValues = LoginFormValues & { email: string };
export type ChangePasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export const USERNAME_MIN_LENGTH = 2;
export const PASSWORD_MIN_LENGTH = 2;

// Translate the keys at render time so errors follow the selected language.
export const required = 'form-validation.required-field';
export const usernameRules = {
  required,
  minLength: { value: USERNAME_MIN_LENGTH, message: 'security.error.username-min-length' },
  pattern: {
    value: /^[-a-zA-Z0-9_.!~*'()@]+$/,
    message: 'security.error.username-must-be-url-safe',
  },
};

export const passwordRules = {
  required,
  minLength: { value: PASSWORD_MIN_LENGTH, message: 'form-validation.required-min-length' },
};

export const emailRules = {
  required,
  pattern: {
    // HTML email syntax allows local domains such as user@localhost.
    value:
      /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
    message: 'form-validation.invalid-email',
  },
};
