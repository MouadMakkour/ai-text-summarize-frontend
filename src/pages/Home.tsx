import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { summarizeText } from "../api/summarize";
import TextInput from "../components/TextInput";
import SummaryResult from "../components/SummaryResult";

export default function Home() {
  const [text, setText] = useState("");

  const mutation = useMutation({
    mutationFn: summarizeText,
  });

  return (
    <div className="container">
      <h1>AI Text Summarizer</h1>

      <TextInput value={text} onChange={setText} />

      <button
        onClick={() => mutation.mutate(text)}
        disabled={mutation.isPending || !text.trim()}
      >
        {mutation.isPending ? "Summarizing..." : "Summarize"}
      </button>

      {mutation.isError && (
        <p className="error">Something went wrong. Try again.</p>
      )}

      {mutation.data && <SummaryResult summary={mutation.data} />}
    </div>
  );
}