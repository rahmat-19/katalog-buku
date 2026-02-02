import { useEffect, useState } from "react";
import api from "../lib/axios";

const useGetDatas = (url) => {
  const [datas, setDatas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDatas = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(url);
        console.log(data);
        
        setDatas(data.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDatas();
  }, [url]);

  return { datas, loading, error };
};

export default useGetDatas;
