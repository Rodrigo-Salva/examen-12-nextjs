interface ActionButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export default function ActionButton({
  label,
  variant = "primary",
  disabled = false,
  loading = false,
  onClick,
}: ActionButtonProps) {
  const base = "px-4 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${styles[variant]} ${disabled || loading ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      )}
      {loading ? "Cargando..." : label}
    </button>
  );
}