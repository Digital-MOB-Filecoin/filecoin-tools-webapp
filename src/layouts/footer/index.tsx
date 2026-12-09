import { useNetworks } from 'src/contexts/network-provider';
import { useMeta } from 'src/queries/useMeta.ts';
import { formatDate } from 'src/utils/functions/format-date.ts';

import * as SC from './styles';

export function Footer() {
  const { data } = useMeta();
  const { heightToDate } = useNetworks();

  const epoch = data?.stateBaseOfEpoch;
  const date = epoch != null ? heightToDate(epoch) : null;

  return (
    <SC.Wrapper as="footer">
      <SC.Container className="container">
        <SC.Item>
          <SC.Label>Chain state at epoch</SC.Label>
          <SC.Value>{epoch != null ? epoch.toLocaleString() : '—'}</SC.Value>
        </SC.Item>
        {date && date !== '--' && (
          <SC.Item>
            <SC.Label>Indexed at</SC.Label>
            <SC.Value>{formatDate(date)}</SC.Value>
          </SC.Item>
        )}
      </SC.Container>
    </SC.Wrapper>
  );
}
