import styled from '@emotion/styled';
import type { MenuItemProps } from '@mui/material/MenuItem';
import { default as MaterialUIMenuItem } from '@mui/material/MenuItem';
import React from 'react';

type HTMLElementTagName = keyof HTMLElementTagNameMap;
type MenuItemRef = HTMLElementTagNameMap[HTMLElementTagName];

interface Props extends Omit<MenuItemProps, 'component'> {
  component?: HTMLElementTagName;
}

const MenuItem = function MenuItem({
  ref,
  component = 'li',
  ...props
}: Props & { ref?: React.RefObject<MenuItemRef | null> }) {
  return <StyledMaterialUIMenuItem component={component} {...props} ref={ref} />;
};

export default MenuItem;
// the cast keeps the polymorphic `component` prop that styled() drops
const StyledMaterialUIMenuItem = styled(MaterialUIMenuItem)({
  outline: 'none',
}) as typeof MaterialUIMenuItem;
