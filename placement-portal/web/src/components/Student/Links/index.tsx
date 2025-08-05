import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import Button from "../../Button";
import { DataTable } from "../../DataTable";
import { toast } from "react-toastify";
import Manipulate from "./Manipulate";
import DeleteDialog from "./DeleteDialog";
import { objectToFormData } from "../../../globalValue";
import styles from "./Links.module.css";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import {
  useCreateStudentLinkMutation,
  useDeleteStudentLinkMutation,
  useGetStudentLinkByIdQuery,
  useUpdateStudentLinkMutation,
} from "../../../store/services/studentLink.api";

const defaultData = {
  id: undefined as number | undefined,
  title: "",
  url: "",
  file: undefined as File | undefined,
};
interface LinksProps {
  onNext?: () => void;
  onPrev?: () => void;
}

const Links: React.FC = ({ onNext, onPrev }: LinksProps) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState<"ADD" | "EDIT" | "DELETE">("ADD");
  const [defaultValues, setDefaultValues] = useState(defaultData);
  const [isOpen, setIsOpen] = useState(false);

  const limit = 10;
  const offset = (page - 1) * limit;

  const user = useSelector((state: RootState) => state.auth.user) as IUser;

  const { data, isLoading, refetch } = useGetStudentLinkByIdQuery({
    id: user.id,
    limit,
    offset,
    search,
  });

  const [createLink] = useCreateStudentLinkMutation();
  const [updateLink] = useUpdateStudentLinkMutation();
  const [deleteLink] = useDeleteStudentLinkMutation();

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

  const handleSubmit = async (values: Partial<IFileUploadData>) => {
    values.userId = user.id;
    const formData = objectToFormData(values);

    try {
      if (mode === "ADD") {
        const res = await createLink(formData).unwrap();
        toast.success(res.message);
      } else {
        const res = await updateLink({
          id: values.id,
          updatedLinks: formData,
        }).unwrap();
        toast.success(res.message);
      }
      refetch();
      setDefaultValues(defaultData);
      setIsOpen(false);
    } catch (error: unknown) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const handleDelete = async () => {
    if (!defaultValues?.id) return;
    try {
      const res = await deleteLink(defaultValues.id).unwrap();
      toast.success(res.message);
      refetch();
      setDefaultValues(defaultData);
      setIsOpen(false);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Failed to delete");
    }
  };

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={styles.wrapper}
      >
        <h2 className={styles.header2}>Important Links</h2>
        <div className={styles.headAction}>
          <h4>Links</h4>
          <Button
            type="button"
            onClick={() => {
              setMode("ADD");
              setDefaultValues(defaultData);
              setIsOpen(true);
            }}
            title="+ Add Links"
          />
        </div>

        <DataTable
          fetchData={fetchFromServer}
          columns={[{ label: "Title", accessor: "title" }]}
          loading={isLoading}
          actions={[
            {
              label: "✏️",
              onClick: (row) => {
                setMode("EDIT");
                setDefaultValues(row as typeof defaultData);
                setIsOpen(true);
              },
            },
            {
              label: "🗑️",
              onClick: (row) => {
                setMode("DELETE");
                setDefaultValues(row as typeof defaultData);
                setIsOpen(true);
              },
            },
          ]}
        />
      </motion.div>
      <div className={styles.buttonGroup}>
        {onPrev && (
          <Button
            type="button"
            buttonType="secondary"
            title="Back"
            onClick={onPrev}
          />
        )}
        {onNext && (
          <Button
            type="button"
            disabled={!data?.data.length}
            onClick={onNext}
            title="Submit"
          />
        )}
      </div>
      <Manipulate
        isOpen={isOpen && (mode === "ADD" || mode === "EDIT")}
        mode={mode}
        onClose={() => {
          setIsOpen(false);
          setDefaultValues(defaultData);
        }}
        defaultValues={defaultValues}
        onSubmitHandler={handleSubmit}
      />

      <DeleteDialog
        isOpen={isOpen && mode === "DELETE"}
        onClose={() => {
          setIsOpen(false);
          setDefaultValues(defaultData);
        }}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default Links;
