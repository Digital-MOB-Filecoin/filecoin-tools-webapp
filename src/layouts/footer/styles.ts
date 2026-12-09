import styled from 'styled-components';

import { sBody, themeColors } from 'src/styles/global';

export const Wrapper = styled.div`
  border-top: 1px solid ${themeColors.gray['700']};
  margin-top: auto;
`;

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
  padding-top: 20px;
  padding-bottom: 20px;
`;

export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Label = styled.span`
  ${sBody};
  color: ${themeColors.gray['500']};
`;

export const Value = styled.span`
  ${sBody};
  color: ${themeColors.white.itself};
`;
