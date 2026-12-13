import styled from '@emotion/styled';
import TextField from '@mui/material/TextField';
import type { FC } from 'react';
import React from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import type { Theme } from '../../';
import type { LoginFormValues } from '../../utils/schemas';
import { USERNAME_MIN_LENGTH, usernameRules } from '../../utils/schemas';

const StyledTextField = styled(TextField)<{ theme?: Theme }>(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

interface Props {
  register: UseFormRegister<LoginFormValues>;
  errors: FieldErrors<LoginFormValues>;
}

const UsernameField: FC<Props> = ({ register, errors }) => {
  const { t } = useTranslation();

  return (
    <StyledTextField
      autoComplete="username"
      error={!!errors.username}
      fullWidth={true}
      helperText={
        errors.username?.message
          ? t(errors.username.message, { length: USERNAME_MIN_LENGTH })
          : undefined
      }
      id="login--dialog-username"
      {...register('username', usernameRules)}
      label={t('form.username')}
      placeholder={t('form-placeholder.username')}
      required={true}
      variant="outlined"
    />
  );
};

export default UsernameField;
