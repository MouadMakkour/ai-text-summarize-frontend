type Props = {
  summary: string;
};

export default function SummaryResult({ summary }: Props) {
  return (
    <div className="result">
      <h2>Summary</h2>
      <p>{summary}</p>
    </div>
  );
}