interface CourseCardProps {
  imagen: string;
  nombre: string;
  descripcion: string;
  categoria: string;
}

export default function CourseCard({ imagen, nombre, descripcion, categoria }: CourseCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img src={imagen} alt={nombre} className="w-full h-48 object-cover" />
      <div className="p-4">
        <span className="text-xs font-semibold text-blue-500 uppercase">{categoria}</span>
        <h2 className="text-lg font-bold text-gray-800 mt-1">{nombre}</h2>
        <p className="text-sm text-gray-500 mt-2">{descripcion}</p>
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Ver Detalles
        </button>
      </div>
    </div>
  );
}