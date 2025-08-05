import { useCallback, useState } from "react";
import DataContainer from "../../components/DataConatiner";
import NewsBox from "../../components/NewsBox";
import { useGetNewssQuery } from "../../store/services/news.api";

const Newss = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 10;
  const offset = (page - 1) * limit;

  const { data, isLoading } = useGetNewssQuery({ limit, offset, search });

  const fetchData = useCallback(
    async (params?: { page: number; search?: string }) => {
      const page = params?.page || 1;
      const search = params?.search || "";
      setPage(page);
      setSearch(search);
      return {
        data: data?.data || [],
        total: data?.total || 0,
      };
    },
    [data?.data, data?.total]
  );

  return (
    <DataContainer<INews> fetchData={fetchData} loading={isLoading}>
      {(data) => <NewsBox data={data} />}
    </DataContainer>
  );
};

export default Newss;
