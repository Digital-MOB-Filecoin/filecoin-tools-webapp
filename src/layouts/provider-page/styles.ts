import { NavLink } from 'react-router-dom';

import styled from 'styled-components';

import { Button } from 'src/components/button';
import { sBody, themeColors, xlBody } from 'src/styles/global';

export const DealInfoContainer = styled.div`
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

export const SecondRow = styled.dl`
  display: grid;
  grid-gap: 16px;
  grid-template-columns: repeat(12, 1fr);
  margin-bottom: 48px;

  > div {
    grid-column: span 4 / span 1;
  }

  @media screen and (max-width: 768px) {
    > div {
      grid-column: span 6 / span 1;
    }
  }
  @media screen and (max-width: 480px) {
    > div {
      grid-column: span 12 / span 1;
    }
  }
`;

export const DealIdContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const H2 = styled.h2`
  margin-bottom: 4px;
`;

export const DealId = styled.div`
  ${sBody};
  color: ${themeColors.gray['500']};
`;

export const DealIdRow = styled.div`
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

export const Link = styled(NavLink)`
  color: ${themeColors.white.itself};

  &:focus,
  &:hover {
    color: ${themeColors.gray['500']};
  }

  &:active {
    color: ${themeColors.gray['600']};
  }
`;
