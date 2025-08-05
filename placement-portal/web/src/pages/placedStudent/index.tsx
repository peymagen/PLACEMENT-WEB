import { useGetRecentPlacedQuery } from "../../store/services/jobApply.api";
import { motion } from "framer-motion";
import styles from "./placedStudent.module.css";
import { DataTable } from "../../components/DataTable";
import { useCallback, useState } from "react";

const PlacedStudent = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const limit = 10;
  const offset = (page - 1) * limit;
  const { data, isLoading } = useGetRecentPlacedQuery({
    limit,
    offset,
    search,
  });

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };
  const fetchFromServer = useCallback(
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
    [data]
  );
  return (
    <div className="container">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={itemVariants}
        className={styles.formContainer}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>News List</h1>
        </div>
        <DataTable
          fetchData={fetchFromServer}
          columns={[
            { label: "ID", accessor: "id" },
            { label: "Title", accessor: "title" },
            { label: "Content", accessor: "content" },
          ]}
          loading={isLoading}
        />
      </motion.div>
    </div>
  );
};

export default PlacedStudent;
