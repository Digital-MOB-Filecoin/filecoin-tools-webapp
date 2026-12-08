import styled from 'styled-components';

import { Button } from 'src/components/button';
import { sBody, themeColors, xlBody } from 'src/styles/global';

export const SearchInfoContainer = styled.div`
  margin: 64px 0 64px 0;
`;

export const FirstRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 64px;

  @media screen and (max-width: 768px) {
    align-items: center;
    margin-bottom: 48px;
  }
`;

export const IdContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const H2 = styled.h2`
  margin-bottom: 4px;
`;

export const Subtitle = styled.div`
  ${sBody};
  color: ${themeColors.gray['500']};
`;

export const IdRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const H3 = styled.h3`
  ${xlBody};
  margin: 0;
`;

export const TableContainer = styled.div`
  margin: 64px 0;
`;

export const InactiveSearchButton = styled(Button)`
  color: ${themeColors.gray['500']};
  border-color: ${themeColors.gray['500']};

  &:hover {
    color: ${themeColors.white.itself};
  }
`;
