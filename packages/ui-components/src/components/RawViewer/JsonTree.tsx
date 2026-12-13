import styled from '@emotion/styled';
import FileCopy from '@mui/icons-material/FileCopy';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { Theme } from '../../Theme';
import { copyToClipBoardUtility } from '../CopyClipboard';

export const MAX_EXPANDED_ENTRIES = 100;
const GROUP_SIZE = 10;
const MAX_STRING_LENGTH = 200;

const Tree = styled('div')<{ theme?: Theme }>(({ theme }) => ({
  fontFamily: 'monospace',
  lineHeight: 1.6,
  overflowWrap: 'anywhere',
  '& ul': {
    listStyle: 'none',
    margin: 0,
    paddingInlineStart: '1.5em',
    borderInlineStart: '1px solid ' + theme.palette.divider,
  },
  '& button': {
    font: 'inherit',
    cursor: 'pointer',
    background: 'none',
    color: 'inherit',
    padding: 0,
    border: 0,
    textAlign: 'start',
  },
  '& button[aria-expanded]::before': { content: '"▸ "' },
  '& button[aria-expanded=true]::before': { content: '"▾ "' },
  '& button[aria-label]': { marginInlineStart: '0.5em', color: theme.palette.text.secondary },
  '& svg': { fontSize: '1em', verticalAlign: 'middle' },
  '& strong': { color: theme.palette.primary.main },
  '& span': { color: theme.palette.success.main, whiteSpace: 'pre-wrap' },
}));

type EntryProps = {
  name: string;
  value: unknown;
  depth: number;
  offset?: number;
};

function Entry({ name, value, depth, offset = 0 }: EntryProps) {
  const { t } = useTranslation();
  const container = value !== null && typeof value === 'object';
  const array = Array.isArray(value);
  const size = array ? value.length : container ? Object.keys(value).length : 0;
  const longString = typeof value === 'string' && value.length > MAX_STRING_LENGTH;
  const [open, setOpen] = useState(
    depth === 0 || (depth === 1 && size <= MAX_EXPANDED_ENTRIES && !longString)
  );
  const label = <strong>{name}</strong>;

  function children() {
    if (!container) {
      return null;
    }
    if (array && size > GROUP_SIZE) {
      return Array.from({ length: Math.ceil(size / GROUP_SIZE) }, (_, index) => {
        const start = index * GROUP_SIZE;
        const end = Math.min(start + GROUP_SIZE, size);
        return (
          <li key={start}>
            <Entry
              name={'[' + start + ' … ' + (end - 1) + ']'}
              value={value.slice(start, end)}
              depth={depth + 1}
              offset={start}
            />
          </li>
        );
      });
    }
    return Object.entries(value).map(([key, child]) => (
      <li key={key}>
        <Entry name={array ? String(offset + Number(key)) : key} value={child} depth={depth + 1} />
      </li>
    ));
  }

  return (
    <>
      {size > 0 || longString ? (
        <button aria-expanded={open} onClick={() => setOpen(!open)} type="button">
          {label}{' '}
          {longString ? (
            <span>{JSON.stringify(open ? value : value.slice(0, MAX_STRING_LENGTH) + '…')}</span>
          ) : array ? (
            '[' + size + ']'
          ) : (
            '{' + size + '}'
          )}
        </button>
      ) : (
        <>
          {label}: <span>{JSON.stringify(value)}</span>
        </>
      )}
      <button
        aria-label={t('copy-to-clipboard') + ' ' + name}
        onClick={(event) => copyToClipBoardUtility(JSON.stringify(value, null, 2))(event)}
        type="button"
      >
        <FileCopy />
      </button>
      {open && size > 0 && <ul>{children()}</ul>}
    </>
  );
}

export default function JsonTree({ value }: { value: object }) {
  return (
    <Tree>
      <Entry depth={0} name="root" value={value} />
    </Tree>
  );
}
