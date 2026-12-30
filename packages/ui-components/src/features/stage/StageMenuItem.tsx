import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { MenuItem } from '../../';
import { Route } from '../../utils';

/** Link to the staged packages in the menu of the logged in user. */
const StageMenuItem: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <MenuItem
      data-testid="stagedPackagesMenuItem"
      id="stagedPackagesMenuItem"
      onClick={() => {
        onClick();
        navigate(Route.STAGE);
      }}
    >
      {t('stage.menu')}
    </MenuItem>
  );
};

export default StageMenuItem;
