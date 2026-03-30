export default function Home() {
  const mahasiswa = [
    { no: 1, nama: "Agus", asal: "Bandung" },
    { no: 2, nama: "Budi", asal: "Jakarta" },
    { no: 3, nama: "Roni", asal: "Surabaya" },
  ];

  return (
    <main className="min-h-screen p-8 bg-white text-black">
      <div className="max-w-2xl mx-auto">
        {/* Judul */}
        <h1 className="text-2xl font-bold text-center mb-6">
          Daftar Mahasiswa
        </h1>

        {/* Tabel */}
        <table className="w-full border-collapse border-2 border-black">
          <thead>
            <tr className="bg-gray-200">
              <th className="border-2 border-black px-4 py-2 text-center font-bold">
                No
              </th>
              <th className="border-2 border-black px-4 py-2 text-center font-bold">
                Nama
              </th>
              <th className="border-2 border-black px-4 py-2 text-center font-bold">
                Asal
              </th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((mhs) => (
              <tr key={mhs.no}>
                <td className="border-2 border-black px-4 py-2 text-center">
                  {mhs.no}
                </td>
                <td className="border-2 border-black px-4 py-2">{mhs.nama}</td>
                <td className="border-2 border-black px-4 py-2">{mhs.asal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
