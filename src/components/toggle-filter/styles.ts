import styled from 'styled-components';

import { sBody, themeColors } from 'src/styles/global';

export const Label = styled.label<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid ${({ $checked }) =>
    $checked ? themeColors.gray['500'] : themeColors.gray['600']};
  background: ${({ $checked }) =>
    $checked ? themeColors.hex2Rgba(themeColors.gray['500'], 0.1) : 'transparent'};
  color: ${({ $checked }) => ($checked ? themeColors.white.itself : themeColors.gray['500'])};
  ${sBody};
  cursor: pointer;
  user-select: none;
  white-space: nowrap;

  &:hover {
    border-color: ${themeColors.gray['500']};
    color: ${themeColors.white.itself};
  }
`;

export const Checkbox = styled.input.attrs({ type: 'checkbox' })`
  width: 14px;
  height: 14px;
  accent-color: ${themeColors.white.itself};
  cursor: pointer;
  flex-shrink: 0;
`;
