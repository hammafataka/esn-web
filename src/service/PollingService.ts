import { useEffect, useState } from "react";
import { useApi } from "../api/AxiosInstance.ts";
import { EventModel } from "../components/event/EventModel.ts";

export const pollData = (page: number, url: string) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLast, setIsLast] = useState(false);
  const { api } = useApi();
  const fetchData = async (page: number) => {
    setLoading(true);
    return await api
      .get(url + `?page=${page}`)
      .then((response) => {
        const isLast = response.data.last as boolean;
        setIsLast(isLast);
        const pageNumber = response.data.pageable.pageNumber;

        if (response.data.numberOfElements > 0 && pageNumber === page) {
          setData((prevState) => {
            const newData = [...prevState];
            response.data.content.forEach((newItem) => {
              const itemExists = newData.some((existingItem) => existingItem.id === newItem.id);
              if (!itemExists) {
                newData.push(newItem as EventModel);
              }
            });
            return newData;
          });
        }
      })
      .catch((error) => console.error("Failed to fetch data:", error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!isLast) {
      fetchData(page);
    }
  }, [page, isLast]);

  return { loading, data, isLast, fetchData, setData };
};
