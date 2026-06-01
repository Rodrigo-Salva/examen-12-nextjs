import { NextResponse } from "next/server";

let courses = [
  { id: 1, nombre: "React Avanzado", categoria: "Frontend", duracion: 40 },
  { id: 2, nombre: "Node.js y Express", categoria: "Backend", duracion: 35 },
  { id: 3, nombre: "Next.js Full Stack", categoria: "Full Stack", duracion: 45 },
];

export async function GET() {
  return NextResponse.json(courses);
}

export async function POST(request: Request) {
  try {
    const newCourse = await request.json();

    const course = {
      id: courses.length + 1,
      nombre: newCourse.nombre,
      categoria: newCourse.categoria,
      duracion: newCourse.duracion,
    };

    courses.push(course);

    return NextResponse.json(
      { message: "Curso registrado correctamente", course },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error al registrar el curso" },
      { status: 500 }
    );
  }
}