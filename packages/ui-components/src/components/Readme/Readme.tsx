import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useTheme } from '@mui/material/styles';
import type { HLJSApi } from 'highlight.js';
import React, { useEffect, useMemo, useState } from 'react';

import './github-markdown.css';
import './hljs-github-dark.css';
import './hljs-github-light.css';
import type { Props } from './types';
import { parseReadme } from './utils';

const Readme: React.FC<Props> = ({ description }) => {
  const theme = useTheme();
  const dataTheme = theme.palette.mode;
  const [allLanguages, setAllLanguages] = useState<HLJSApi>();
  const { html, needsLanguages } = useMemo(
    () => parseReadme(description, allLanguages),
    [description, allLanguages]
  );

  useEffect(() => {
    if (!needsLanguages || allLanguages) {
      return;
    }
    import('highlight.js').then(
      ({ default: highlighter }) => setAllLanguages(highlighter),
      () => {
        /* Keep the escaped code readable if the optional chunk is unavailable. */
      }
    );
  }, [needsLanguages, allLanguages]);

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box data-testid="readme" sx={{ m: 2 }}>
          <Wrapper
            className="markdown-body hljs"
            data-theme={dataTheme}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};
export default Readme;

const Wrapper = styled('div')({
  ul: {
    listStyle: 'disc',
  },
  img: {
    maxWidth: '100%',
  },
});
