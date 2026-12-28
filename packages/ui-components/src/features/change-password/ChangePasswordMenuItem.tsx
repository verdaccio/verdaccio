import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { MenuItem } from '../../';
import { Route } from '../../utils';

/** Link to change the password in the menu of the logged in user. */
const ChangePasswordMenuItem: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <MenuItem
      data-testid="changePasswordMenuItem"
      id="changePasswordMenuItem"
      onClick={() => {
        onClick();
        navigate(Route.CHANGE_PASSWORD);
      }}
    >
      {t('security.changePassword.title')}
    </MenuItem>
  );
};

export default ChangePasswordMenuItem;
