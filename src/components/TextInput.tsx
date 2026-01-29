type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function TextInput({ value, onChange }: Props) {
  return (
    <textarea
      placeholder="Paste your text here..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}