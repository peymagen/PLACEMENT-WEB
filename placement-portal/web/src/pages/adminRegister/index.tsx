import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Register.module.css";
import Button from "../../components/Button";
import { DataTable } from "../../components/DataTable";
import {
  useCreateAdminMutation,
  useDeleteAdminMutation,
  useGetCompaniesQuery,
  usePatchAdminMutation,
  useUpdateAdminAccessMutation,
} from "../../store/services/admin.api";
import Manipulate from "./manipulate";
import { objectToFormData } from "../../globalValue";
import { toast } from "react-toastify";
import DeleteDialog from "./DeleteDialog";
import PermissionManipulate from "./permission";

const AdminRegister: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"ADD" | "EDIT" | "DELETE" | "SETTING">(
    "ADD"
  );

  const defaultData = {
    id: undefined as number | undefined,
    name: "",
    position: "",
    email: "",
    phone: "",
    userId: undefined as number | undefined,
    permission: {},
  };

  const [defaultValues, setDefaultValues] = useState(defaultData);

  const [createAdmin] = useCreateAdminMutation();
  const [updateAdmin] = usePatchAdminMutation();
  const [deleteAdmin] = useDeleteAdminMutation();

  const limit = 10;
  const offset = (page - 1) * limit;

  const { data, isLoading, refetch } = useGetCompaniesQuery({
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

  const handleSubmit = async (form: Partial<typeof defaultData>) => {
    const cleanedData = form;
    const fd = objectToFormData(cleanedData);

    try {
      let res;
      if (mode === "ADD") {
        const result = await createAdmin(fd).unwrap();
        res = result;
      } else {
        fd.delete("email");
        fd.delete("updatedOn");
        fd.delete("createdOn");
        const result = await updateAdmin({
          updatedAdmin: fd,
          id: form.id,
        }).unwrap();
        res = result;
      }

      toast.success(res?.message || "Success");
      refetch();
      setDefaultValues(defaultData);
      setIsOpen(false);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };
  const [updateAccess] = useUpdateAdminAccessMutation();

  const handleAccessSubmit = async (form: Partial<IPermissions>) => {
    try {
      const result = await updateAccess({
        updatedAdmin: { ...form, userId: defaultValues.userId },
        id: defaultValues.userId,
      }).unwrap();
      toast.success(result?.message || "Success");
      refetch();
      setDefaultValues(defaultData);
      setIsOpen(false);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const handleDelete = async () => {
    deleteAdmin(defaultValues.id!)
      .unwrap()
      .then((res) => {
        toast.success(res.message || "Admin deleted");
        refetch();
        setIsOpen(false);
        setDefaultValues(defaultData);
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
          <h1 className={styles.title}>Admin Management</h1>
          <Button
            type="button"
            isLoading={isLoading}
            buttonType="primary"
            title="Add Admin"
            onClick={() => {
              setIsOpen(true);
              setMode("ADD");
            }}
          />
        </div>
        <DataTable
          fetchData={fetchFromServer}
          columns={[
            { label: "ID", accessor: "id" },
            { label: "Name", accessor: "name" },
            { label: "Position", accessor: "position" },
            { label: "Email", accessor: "email" },
            { label: "Phone", accessor: "phone" },
          ]}
          loading={isLoading}
          actions={[
            {
              label: "\u{1F441}",
              onClick: (row) => {
                setDefaultValues(row as typeof defaultData);
                setIsOpen(true);
                setMode("SETTING");
              },
            },
            {
              label: "\u{270D}",
              onClick: (row) => {
                setDefaultValues(row as typeof defaultData);
                setMode("EDIT");
                setIsOpen(true);
              },
            },
            {
              label: "\u{1F5D1}",
              onClick: (row) => {
                setDefaultValues(row as typeof defaultData);
                setMode("DELETE");
                setIsOpen(true);
              },
            },
          ]}
        />
      </motion.div>

      <Manipulate
        isOpen={isOpen && (mode === "ADD" || mode === "EDIT")}
        onClose={() => {
          setIsOpen(false);
          setDefaultValues(defaultData);
        }}
        defaultValues={defaultValues}
        mode={mode}
        onSubmitHandler={handleSubmit}
      />
      <PermissionManipulate
        isOpen={isOpen && mode === "SETTING"}
        onClose={() => {
          setIsOpen(false);
          setDefaultValues(defaultData);
        }}
        defaultValues={defaultValues}
        onSubmitHandler={handleAccessSubmit}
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

export default AdminRegister;
