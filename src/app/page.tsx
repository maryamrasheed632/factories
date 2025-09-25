// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Factory
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/factory.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-gray-600 text-center max-w-lg">
    
      </p>Factory life refers to the working conditions and experiences of individuals employed in industrial factories during the 18th and 19th centuries, primarily driven by the Industrial Revolution.
    </main>
  );
}
