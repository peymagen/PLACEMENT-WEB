import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import styles from "./job.module.css";
import Button from "../../components/Button";
import { DataTable } from "../../components/DataTable";
import { toast } from "react-toastify";
import {
  useDeleteJobMutation,
  useGetJobByIdQuery,
} from "../../store/services/job.api";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import DeleteDialog from "./DeleteDialog";

const JobList: React.FC = ({ id }: { id?: number }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);

  const [deleteJob] = useDeleteJobMutation();

  const limit = 10;
  const offset = (page - 1) * limit;
  const user = useSelector((state: RootState) => state.auth.user) as IUser;

  const { data, isLoading, refetch } = useGetJobByIdQuery({
    id: id ? id : user.id,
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

  const handleDelete = async () => {
    deleteJob(selectedId)
      .unwrap()
      .then((res) => {
        toast.success(res.message || "Job deleted");
        refetch();
        setIsOpen(false);
        setSelectedId(0);
      })
      .catch((error: unknown) => {
        toast.error(
          error instanceof Error ? error.message : "Something went wrong"
        );
      });
  };

  return (
    <div className="container">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={itemVariants}
        className={styles.formContainer}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>Job List</h1>
          {user?.role === "COMPANY" && (
            <Button
              type="button"
              isLoading={isLoading}
              buttonType="primary"
              title="+ Add Job"
              onClick={() => {}}
            />
          )}
        </div>
        <DataTable
          fetchData={fetchFromServer}
          columns={[
            { label: "ID", accessor: "id" },
            { label: "Title", accessor: "title" },
            { label: "Designation", accessor: "designation" },
            { label: "Location", accessor: "location" },
            { label: "Last Date", accessor: "endDate" },
          ]}
          loading={isLoading}
          actions={[
            {
              label: "\u{1F441}",
              onClick: (row) => {
                console.log(row);
              },
            },
            {
              label: "\u{270D}",
              onClick: (row) => {
                console.log(row);
              },
            },
            {
              label: "\u{1F5D1}",
              onClick: (row) => {
                setSelectedId(row?.id as number);
                setIsOpen(true);
              },
            },
          ]}
        />
      </motion.div>
      <DeleteDialog
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default JobList;
