import CourseCard from "@/components/CourseCard";
import StatusBadge from "@/components/StatusBadge";
import ActionButton from "@/components/ActionButton";

export default function Home() {
  return (
    <div className="p-8 space-y-4">
      <CourseCard
        imagen="https://placehold.co/400x200"
        nombre="React Avanzado"
        descripcion="Aprende React desde cero hasta nivel avanzado."
        categoria="Frontend"
      />
      <StatusBadge status="Activo" />
      <ActionButton label="Guardar" variant="primary" />
      <ActionButton label="Cancelar" variant="secondary" />
      <ActionButton label="Enviando" loading={true} />
      <ActionButton label="Bloqueado" disabled={true} />
    </div>
  );
}