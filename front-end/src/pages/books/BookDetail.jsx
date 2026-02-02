import { useParams, useNavigate } from "react-router-dom";
import useGetData from "../../hooks/useGetData";
import CardLoadingSkelton from "../../components/CardLoadingSkelton";
import api from "../../lib/axios";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = useGetData(`/books/${id}`);

  const deleteBook = async () => {
    alert("Menghapus buku...");
    try {
      const response = await api.delete(`/books/${id}`);
      alert("Buku berhasil dihapus!");
      navigate("/dashboard");
    } catch (error) {
      alert("Gagal menghapus buku: " + error.message);
    }
  };

  // Loading State
  if (loading) {
    return <CardLoadingSkelton />;
  }

  // Error State
  if (error) {
    return (
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-6">
        <div className="text-center py-12">
          <p className="text-red-600 text-lg font-semibold">⚠️ Error</p>
          <p className="text-gray-600 mt-2">{error}</p>
        </div>
      </div>
    );
  }

  // Empty Data State
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-6">
        <div className="text-center py-12">
          <p className="text-3xl mb-4">📭</p>
          <p className="text-gray-600 text-lg font-semibold">
            Buku tidak ditemukan
          </p>
          <p className="text-gray-500 mt-2">Silakan coba buku lain</p>
        </div>
      </div>
    );
  }

  // Data Available
  const book = data;

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* IMAGE */}
        <div className="md:col-span-1">
          <img
            src={book.cover_image || book.image}
            alt={book.title}
            className="w-full h-[420px] object-cover rounded-lg"
          />
        </div>

        {/* INFO */}
        <div className="md:col-span-2 flex flex-col">
          <h1 className="text-3xl font-bold mb-2">{book.title}</h1>

          <p className="text-gray-600 mb-4">
            oleh{" "}
            <span className="font-semibold">
              {book.author} - ({book.publication_year})
            </span>
          </p>

          <div className="flex flex-wrap gap-3 mb-4">
            {book.category && (
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {book.category}
              </span>
            )}
            {book.rating && (
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                ⭐ {book.rating}
              </span>
            )}
            {book.stock !== undefined && (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Stok {book.stock}
              </span>
            )}
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {book.description || book.synopsis || "Deskripsi tidak tersedia"}
          </p>

          <span className="block mb-4">
            Jumlah Halaman: {book.page_count || "Tidak tersedia"}
          </span>

          {/* ACTION */}
          <div className="mt-auto flex gap-4">
            <button
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              onClick={() => navigate(`/books/${id}/edit`)}
            >
              Edit
            </button>
            <button
              className="border bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
              onClick={deleteBook}
            >
              Delete
            </button>
            <button
              className="border bg-gray-300 px-6 py-2 rounded hover:bg-gray-100"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
