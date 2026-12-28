import { Link, Typography } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router';

import { Route } from '../../utils';

/** Invitation to sign up shown under the login form. `next` is where the login continues. */
const CreateUserLink: React.FC<{ next: string }> = ({ next }) => {
  const { t } = useTranslation();
  return (
    <Typography align="center" sx={{ mt: 2, fontSize: 12 }} variant="body2">
      {t('security.login.noUserQuestion')}
      <Link component={RouterLink} sx={{ ml: 1 }} to={`${Route.ADD_USER}?next=${next}`}>
        {t('security.login.createUser')}
      </Link>
    </Typography>
  );
};

export default CreateUserLink;
