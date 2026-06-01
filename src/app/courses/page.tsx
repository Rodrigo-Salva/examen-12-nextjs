import CourseCard from "@/components/CourseCard";
import StatusBadge from "@/components/StatusBadge";

const courses = [
  {
    id: 1,
    nombre: "React Avanzado",
    descripcion: "Domina hooks, context y patrones avanzados de React.",
    categoria: "Frontend",
    imagen: "https://placehold.co/400x200/3b82f6/ffffff?text=React",
    status: "Activo" as const,
  },
  {
    id: 2,
    nombre: "Node.js y Express",
    descripcion: "Construye APIs REST robustas con Node.js y Express.",
    categoria: "Backend",
    imagen: "https://placehold.co/400x200/22c55e/ffffff?text=Node.js",
    status: "En Progreso" as const,
  },
  {
    id: 3,
    nombre: "Next.js Full Stack",
    descripcion: "Desarrolla aplicaciones completas con Next.js App Router.",
    categoria: "Full Stack",
    imagen: "https://placehold.co/400x200/111827/ffffff?text=Next.js",
    status: "Activo" as const,
  },
  {
    id: 4,
    nombre: "Tailwind CSS",
    descripcion: "Diseña interfaces modernas y responsivas con utility classes.",
    categoria: "Frontend",
    imagen: "https://placehold.co/400x200/06b6d4/ffffff?text=Tailwind",
    status: "Finalizado" as const,
  },
  {
    id: 5,
    nombre: "PostgreSQL Avanzado",
    descripcion: "Optimización de queries, índices y diseño de esquemas.",
    categoria: "Base de Datos",
    imagen: "https://placehold.co/400x200/6366f1/ffffff?text=PostgreSQL",
    status: "En Progreso" as const,
  },
  {
    id: 6,
    nombre: "Docker y Contenedores",
    descripcion: "Containeriza tus aplicaciones y gestiona entornos con Docker.",
    categoria: "DevOps",
    imagen: "https://placehold.co/400x200/0ea5e9/ffffff?text=Docker",
    status: "Activo" as const,
  },
];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Cursos Tecnológicos</h1>
        <p className="text-gray-500 mb-8">Explora nuestro catálogo de cursos disponibles.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="relative">
              <div className="absolute top-3 right-3 z-10">
                <StatusBadge status={course.status} />
              </div>
              <CourseCard
                imagen={course.imagen}
                nombre={course.nombre}
                descripcion={course.descripcion}
                categoria={course.categoria}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

