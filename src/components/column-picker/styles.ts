import styled from 'styled-components';

import { sBody, themeColors } from 'src/styles/global';

export const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid ${themeColors.gray['600']};
  background: transparent;
  color: ${themeColors.gray['500']};
  ${sBody};
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    border-color: ${themeColors.gray['500']};
    color: ${themeColors.white.itself};
  }
`;

export const Panel = styled.div`
  background: ${themeColors.gray['800']};
  border: 1px solid ${themeColors.gray['600']};
  padding: 8px 0;
  min-width: 200px;
  z-index: 100;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
`;

export const PanelHeader = styled.div`
  padding: 6px 16px 10px;
  ${sBody};
  color: ${themeColors.gray['500']};
  border-bottom: 1px solid ${themeColors.gray['700']};
  margin-bottom: 4px;
`;

export const Item = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  cursor: pointer;
  ${sBody};
  color: ${themeColors.gray['500']};
  user-select: none;

  &:hover {
    background: ${themeColors.gray['700']};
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
