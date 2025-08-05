import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import styles from "./event.module.css";
import Button from "../../components/Button";
import { DataTable } from "../../components/DataTable";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import DeleteDialog from "./DeleteDialog";
import {
  useCreateEventMutation,
  useDeleteEventMutation,
  useGetEventsQuery,
  usePatchEventMutation,
} from "../../store/services/event.api";
import Manipulate from "./manipulate";
import { objectToFormData } from "../../globalValue";

const EventList: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [defaultValues, setDefaultValues] = useState<
    Partial<IEvent> | undefined
  >(undefined);

  const [mode, setMode] = useState<"ADD" | "EDIT" | "DELETE">("ADD");

  const [createEvent] = useCreateEventMutation();
  const [updateEvent] = usePatchEventMutation();
  const [deleteEvent] = useDeleteEventMutation();

  const limit = 10;
  const offset = (page - 1) * limit;
  const user = useSelector((state: RootState) => state.auth.user) as IUser;

  const { data, isLoading, refetch } = useGetEventsQuery({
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

  const handleSubmit = async (data: Partial<IEvent>) => {
    const fd = objectToFormData(data);
    try {
      let res: IResponse | undefined;

      if (mode === "ADD") {
        const result = await createEvent(fd).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      } else {
        fd.delete("createdOn");
        fd.delete("updatedOn");
        const result = await updateEvent({
          data: fd,
          id: data.id,
        }).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      }

      toast.success(res?.message || "Operation successful");
      refetch();
      setDefaultValues({});
      setIsOpen(false);
    } catch (error: unknown) {
      console.error("Error during company operation:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const handleDelete = async () => {
    deleteEvent(selectedId)
      .unwrap()
      .then((res) => {
        toast.success(res.message || "Event deleted");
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
          <h1 className={styles.title}>Event List</h1>
          {user?.role === "STUDENT" && (
            <Button
              type="button"
              isLoading={isLoading}
              buttonType="primary"
              title="+ Add Event"
              onClick={() => {
                setIsOpen(true);
                setMode("ADD");
              }}
            />
          )}
        </div>
        <DataTable
          fetchData={fetchFromServer}
          columns={[
            { label: "ID", accessor: "id" },
            { label: "Title", accessor: "title" },
            { label: "Description", accessor: "description" },
            { label: "Date", accessor: "eventDate" },
            { label: "Location", accessor: "location" },
          ]}
          loading={isLoading}
          actions={[
            {
              label: "\u{270D}",
              onClick: (row) => {
                setDefaultValues(row);
                setIsOpen(true);
                setMode("EDIT");
              },
            },
            {
              label: "\u{1F5D1}",
              onClick: (row) => {
                setMode("DELETE");
                setSelectedId(row?.id as number);
                setIsOpen(true);
              },
            },
          ]}
        />
      </motion.div>

      <Manipulate
        isOpen={isOpen && ["ADD", "EDIT"].includes(mode)}
        onClose={() => {
          setIsOpen(false);
          setDefaultValues({});
        }}
        defaultValues={defaultValues as Partial<IEvent>}
        mode={mode}
        onSubmitHandler={(data) => {
          handleSubmit(data);
        }}
      />
      <DeleteDialog
        isOpen={isOpen && mode === "DELETE"}
        onClose={() => {
          setIsOpen(false);
        }}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default EventList;
