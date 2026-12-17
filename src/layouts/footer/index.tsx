import { useMeta } from 'src/queries/useMeta.ts';
import { formatDate } from 'src/utils/functions/format-date.ts';

import * as SC from './styles';

export function Footer() {
  const { data } = useMeta();

  const epoch = data?.stateBaseForEpoch;
  const date = data?.stateBaseForUnixtime ? new Date(data.stateBaseForUnixtime) : null;

  return (
    <SC.Wrapper as="footer">
      <SC.Container className="container">
        <SC.Item>
          <SC.Label>Chain state at epoch</SC.Label>
          <SC.Value>{epoch != null ? epoch.toLocaleString() : '—'}</SC.Value>
        </SC.Item>
        {date && (
          <SC.Item>
            <SC.Value>{formatDate(date)}</SC.Value>
          </SC.Item>
        )}
      </SC.Container>
    </SC.Wrapper>
  );
}
