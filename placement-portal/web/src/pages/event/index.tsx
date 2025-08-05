import { useCallback, useState } from "react";
import { useGetEventsQuery } from "../../store/services/event.api";
import DataContainer from "../../components/DataConatiner";
import EventBox from "../../components/EventBox";

const Events = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 10;
  const offset = (page - 1) * limit;

  const { data, isLoading } = useGetEventsQuery({ limit, offset, search });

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
    <DataContainer<IEvent> fetchData={fetchData} loading={isLoading}>
      {(data) => <EventBox data={data} />}
    </DataContainer>
  );
};

export default Events;
