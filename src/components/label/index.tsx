import * as SC from './styles';

interface Props {
  status?: 'active' | 'inactive' | 'terminated' | 'not-proving';

  [props: string]: any;
}

const getStatusText = (status: Props['status']) => {
  switch (status) {
    case 'active':
      return 'Active';
    case 'inactive':
      return 'Inactive';
    case 'terminated':
      return 'Terminated';
    case 'not-proving':
      return 'Not Proving';
    default:
      return 'Unknown';
  }
};

export function Label({ status, ...rest }: Props) {
  return (
    <SC.Container $status={status} {...rest}>
      {getStatusText(status)}
    </SC.Container>
  );
}
