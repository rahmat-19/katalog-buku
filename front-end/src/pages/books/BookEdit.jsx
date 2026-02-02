import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormInput from "../../components/FormInput";
import FormTextarea from "../../components/FormTextarea";
import useCreateData from "../../hooks/useCreateData";
import useGetData from "../../hooks/useGetData";
import useEditData from "../../hooks/useEditData";

export default function BookEdit() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { data, loading, error } = useGetData(`/books/${id}`);
  const {
    editData,
    loading: createLoading,
    error: createError,
  } = useEditData();

  const [form, setForm] = useState({
    title: "",
    author: "",
    publication_year: 1999,
    description: "",
    category: "",
    cover_image: "",
    page_count: 0,
    rating: 0,
  });

  // Update form ketika data detail berhasil diambil
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      setForm({
        title: data.title || "",
        author: data.author || "",
        publication_year: data.publication_year || 1999,
        description: data.description || "",
        category: data.category || "",
        cover_image: data.cover_image || "",
        page_count: data.page_count || 0,
        rating: data.rating || 0,
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // nanti ganti API
    try {
      await editData(`/books/${id}`, form);

      alert("Buku berhasil diedit!");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
      <h1 className="text-2xl font-bold mb-6">✏️ Edit Katalog Buku</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* JUDUL */}
        <FormInput
          label="Judul Buku"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        {/* PENULIS */}
        <FormInput
          label="Penulis"
          name="author"
          value={form.author}
          onChange={handleChange}
          required
        />

        {/* GRID 2 KOLOM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Tahun Terbit"
            name="publication_year"
            type="number"
            value={form.publication_year}
            onChange={handleChange}
          />
          <FormInput
            label="Kategori"
            name="category"
            value={form.category}
            onChange={handleChange}
          />

          <FormInput
            label="Rating"
            name="rating"
            type="number"
            value={form.rating}
            onChange={handleChange}
          />
          <FormInput
            label="Jumlah Halmaan"
            name="page_count"
            type="number"
            value={form.page_count}
            onChange={handleChange}
          />
        </div>

        {/* IMAGE */}
        <FormInput
          label="URL Cover Buku"
          name="cover_image"
          value={form.cover_image}
          onChange={handleChange}
          placeholder="https://..."
        />

        {/* DESKRIPSI */}
        <FormTextarea
          label="Deskripsi"
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />

        {/* ACTION */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border px-5 py-2 rounded hover:bg-gray-100"
          >
            Batal
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
