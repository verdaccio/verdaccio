import styled from '@emotion/styled';
import * as Flags from 'country-flag-icons/react/3x2';
import React from 'react';
import { Trans, useTranslation } from 'react-i18next';

import type { Theme } from '../../';
import { Logo, useConfig } from '../../';
import { Earth } from '../../components/Icons';
import { Markdown } from '../../utils/markdown';
import { CustomContent, Inner, Left, Love, Right, Wrapper } from './styles';

const countries = [
  [Flags.ES, 'flag.spain'],
  [Flags.NI, 'flag.nicaragua'],
  [Flags.IN, 'flag.india'],
  [Flags.BR, 'flag.brazil'],
  [Flags.CN, 'flag.china'],
  [Flags.AU, 'flag.australia'],
  [Flags.DE, 'flag.germany'],
  [Flags.TW, 'flag.taiwan'],
  [Flags.AT, 'flag.austria'],
  [Flags.CA, 'flag.canada'],
] as const;

function goToVerdaccioWebsite(): void {
  window.open('https://verdaccio.org', '_blank');
}

// only the translated text goes through; the translation does not decide how it is rendered
const Heart: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Love>{children}</Love>;

const Footer = () => {
  const { t } = useTranslation();
  const { configOptions } = useConfig();
  const customFooter = configOptions?.footer?.trim();
  const poweredBy = configOptions?.poweredBy;
  const customPoweredBy = typeof poweredBy === 'string' ? poweredBy.trim() : '';
  return (
    <Wrapper data-testid="footer">
      <Inner>
        {customFooter ? (
          <CustomContent data-testid="footer-custom">
            <Markdown>{customFooter}</Markdown>
          </CustomContent>
        ) : (
          <Left>
            <Trans components={[<Heart key="love" />]} i18nKey="footer.made-with-love-on" />
            <ToolTip>
              <StyledEarth />
              <FlagList data-flags="true">
                {countries.map(([Flag, label]) => (
                  <Icon key={label}>
                    <Flag title={t(label)} />
                  </Icon>
                ))}
              </FlagList>
            </ToolTip>
          </Left>
        )}
        <Right>
          {customPoweredBy ? (
            <CustomContent data-testid="footer-powered-by-custom">
              <Markdown>{customPoweredBy}</Markdown>
            </CustomContent>
          ) : (
            poweredBy !== false &&
            configOptions?.version && (
              <>
                <PoweredBy data-testid="version-footer">{t('footer.powered-by')}</PoweredBy>
                <Logo
                  isDefault={true}
                  onClick={goToVerdaccioWebsite}
                  size="x-small"
                  title={configOptions.version}
                />
              </>
            )
          )}
        </Right>
      </Inner>
    </Wrapper>
  );
};

export default Footer;

const PoweredBy = styled('span')(() => ({
  paddingRight: '5px',
  whiteSpace: 'nowrap',
}));

const StyledEarth = styled(Earth)<{ theme?: Theme }>(({ theme }) => ({
  margin: theme.spacing(0, 1),
}));

const FlagList = styled('span')<{ theme?: Theme }>(({ theme }) => ({
  display: 'inline-grid',
  gridAutoFlow: 'column',
  gridGap: theme.spacing(0, 1),
  position: 'absolute',
  background: theme.palette.greyAthens,
  padding: '1px 4px',
  borderRadius: 3,
  height: 20,
  alignItems: 'center',
  visibility: 'hidden',
  top: -2,
  ':before': {
    content: "''",
    position: 'absolute',
    top: '29%',
    left: -4,
    marginLeft: -5,
    border: '5px solid',
    borderColor: `${theme.palette.greyAthens} transparent transparent transparent`,
    transform: 'rotate(90deg)',
  },
}));

const Icon = styled('div')({
  width: '10px',
});

const ToolTip = styled('span')({
  position: 'relative',
  height: '18px',
  ':hover': {
    '& [data-flags="true"]': {
      visibility: 'visible',
    },
  },
});
