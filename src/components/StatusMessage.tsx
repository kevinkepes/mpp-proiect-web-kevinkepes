type StatusMessageProps = {
  message: string;
  kind: "success" | "error";
};

export function StatusMessage({ message, kind }: StatusMessageProps) {
  return <p className={`status status-${kind}`}>{message}</p>;
}

