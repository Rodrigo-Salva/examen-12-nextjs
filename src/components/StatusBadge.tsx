type Status = "Activo" | "En Progreso" | "Finalizado";

interface StatusBadgeProps {
  status: Status;
}

const statusStyles: Record<Status, string> = {
  Activo: "bg-green-100 text-green-700",
  "En Progreso": "bg-yellow-100 text-yellow-700",
  Finalizado: "bg-gray-100 text-gray-600",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
