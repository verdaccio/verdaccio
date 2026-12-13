import styled from '@emotion/styled';
import TextField from '@mui/material/TextField';
import type { FC } from 'react';
import React from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import type { Theme } from '../../';
import type { LoginFormValues } from '../../utils/schemas';
import { PASSWORD_MIN_LENGTH, passwordRules } from '../../utils/schemas';

const StyledTextField = styled(TextField)<{ theme?: Theme }>(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

interface Props {
  register: UseFormRegister<LoginFormValues>;
  errors: FieldErrors<LoginFormValues>;
}

const PasswordField: FC<Props> = ({ register, errors }) => {
  const { t } = useTranslation();

  return (
    <StyledTextField
      autoComplete="current-password"
      error={!!errors.password}
      fullWidth={true}
      helperText={
        errors.password?.message
          ? t(errors.password.message, { length: PASSWORD_MIN_LENGTH })
          : undefined
      }
      id="login--dialog-password"
      {...register('password', passwordRules)}
      data-testid="password"
      label={t('form.password')}
      placeholder={t('form-placeholder.password')}
      required={true}
      type="password"
      variant="outlined"
    />
  );
};

export default PasswordField;
