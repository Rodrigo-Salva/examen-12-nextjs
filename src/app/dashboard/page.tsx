import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const courses = [
  { id: 1, nombre: "React Avanzado", categoria: "Frontend", status: "Activo" },
  { id: 2, nombre: "Node.js y Express", categoria: "Backend", status: "En Progreso" },
  { id: 3, nombre: "Next.js Full Stack", categoria: "Full Stack", status: "Activo" },
  { id: 4, nombre: "Tailwind CSS", categoria: "Frontend", status: "Finalizado" },
  { id: 5, nombre: "PostgreSQL Avanzado", categoria: "Base de Datos", status: "En Progreso" },
  { id: 6, nombre: "Docker y Contenedores", categoria: "DevOps", status: "Activo" },
];

const total = courses.length;
const activos = courses.filter((c) => c.status === "Activo").length;
const enProgreso = courses.filter((c) => c.status === "En Progreso").length;
const finalizados = courses.filter((c) => c.status === "Finalizado").length;

const badgeColor: Record<string, string> = {
  Activo: "bg-green-100 text-green-700",
  "En Progreso": "bg-yellow-100 text-yellow-700",
  Finalizado: "bg-gray-100 text-gray-600",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-500 mb-8">Resumen general de cursos — TechSolutions</p>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-sm text-gray-500">Total de Cursos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-gray-800">{total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-sm text-gray-500">Cursos Activos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">{activos}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-sm text-gray-500">En Progreso</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-yellow-500">{enProgreso}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-sm text-gray-500">Finalizados</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-gray-500">{finalizados}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs con lista de cursos */}
        <Tabs defaultValue="todos">
          <TabsList className="mb-4">
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="activos">Activos</TabsTrigger>
            <TabsTrigger value="progreso">En Progreso</TabsTrigger>
            <TabsTrigger value="finalizados">Finalizados</TabsTrigger>
          </TabsList>

          {[
            { value: "todos", filter: () => true },
            { value: "activos", filter: (c: any) => c.status === "Activo" },
            { value: "progreso", filter: (c: any) => c.status === "En Progreso" },
            { value: "finalizados", filter: (c: any) => c.status === "Finalizado" },
          ].map(({ value, filter }) => (
            <TabsContent key={value} value={value}>
              <Card>
                <CardContent className="pt-4 space-y-3">
                  {courses.filter(filter).map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center justify-between border-b pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">{course.nombre}</p>
                        <p className="text-sm text-gray-400">{course.categoria}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={badgeColor[course.status]}>{course.status}</Badge>
                        <Button variant="outline" size="sm">Ver</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
}