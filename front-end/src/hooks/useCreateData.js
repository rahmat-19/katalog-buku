import { useState } from "react";
import api from "../lib/axios";

const useCreateData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createData = async (url, payload) => {
    try {
      setLoading(true);
      setError(null);

      const form = { ...payload };
      form.rating = Number(form.rating);
      form.page_count = Number(form.page_count);
      form.publication_year = Number(form.publication_year);

      const response = await api.post(url, form);
      setData(response.data);

      return response.data; // supaya bisa di-await di component
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, createData };
};

export default useCreateData;
