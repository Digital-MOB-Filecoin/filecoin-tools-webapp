import * as SC from './styles';

interface Props {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleFilter({ label, checked, onChange }: Props) {
  return (
    <SC.Label $checked={checked}>
      <SC.Checkbox
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </SC.Label>
  );
}
