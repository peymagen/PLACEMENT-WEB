import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Register.module.css";
import Button from "../../components/Button";
import { DataTable } from "../../components/DataTable";
import {
  useCreateCompanyMutation,
  useDeleteCompanyMutation,
  useGetCompaniesQuery,
  usePatchCompanyMutation,
} from "../../store/services/company.api";
import Manipulate from "./manipulate";
import { objectToFormData } from "../../globalValue";
import { toast } from "react-toastify";
import DeleteDialog from "./DeleteDialog";

const CompanyRegister: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"ADD" | "EDIT" | "DELETE">("ADD");

  const defaultData = {
    id: undefined as number | undefined,
    name: "",
    email: "",
    website: "",
    phone: "",
  };
  const [defaultValues, setDefaultValues] = useState(defaultData);

  const [createCompany] = useCreateCompanyMutation();
  const [updateCompany] = usePatchCompanyMutation();
  const [deleteCompany] = useDeleteCompanyMutation();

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

  const handleSubmit = async (data: Partial<typeof defaultData>) => {
    const fd = objectToFormData(data);

    try {
      let res: IResponse | undefined;

      if (mode === "ADD") {
        const result = await createCompany(fd).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      } else {
        fd.delete("email");
        fd.delete("phone");
        fd.delete("hrName");
        fd.delete("userId");
        fd.delete("companyId");
        fd.delete("createdOn");
        fd.delete("updatedOn");
        const result = await updateCompany({
          updatedCompany: fd,
          id: data.id,
        }).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      }

      toast.success(res?.message || "Operation successful");
      refetch();
      setDefaultValues(defaultData);
      setIsOpen(false);
    } catch (error: unknown) {
      console.error("Error during company operation:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const handleDelete = async () => {
    deleteCompany(defaultValues.id!)
      .unwrap()
      .then((res) => {
        toast.success(res.message || "Company deleted successfully");
        refetch();
        setIsOpen(false);
        setDefaultValues(defaultData);
      })
      .catch((error: unknown) => {
        console.error("Error deleting company:", error);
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
          <h1 className={styles.title}>Companies</h1>
          <Button
            type="button"
            isLoading={isLoading}
            buttonType="primary"
            title="Add New Company"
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
            { label: "Email", accessor: "email" },
            { label: "Website", accessor: "website" },
          ]}
          loading={isLoading}
          actions={[
            {
              label: "\u{1F441}",
              onClick: (row) => {
                setDefaultValues(row as typeof defaultData);
                setIsOpen(true);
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
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setDefaultValues(defaultData);
        }}
        defaultValues={defaultValues}
        mode={mode}
        onSubmitHandler={(data) => {
          handleSubmit(data as Partial<typeof defaultData>);
        }}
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

export default CompanyRegister;
