import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./register.module.css";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { motion } from "framer-motion";
import * as yup from "yup";

// ✅ Validation schema for Company
const companySchema = yup.object().shape({
  name: yup
    .string()
    .required("Company name is required")
    .matches(/^[a-zA-Z0-9 &()\-.,]+$/, "Invalid company name"),
  hrName: yup
    .string()
    .required("HR name is required")
    .matches(/^[a-zA-Z ]+$/, "HR name should only contain letters"),
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("HR email is required")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email must not contain spaces"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
});

export interface CompanyFormData {
  id?: number;
  name: string;
  hrName: string;
  email: string;
  phone: string;
  [x: string]: unknown;
}

const Manipulate: React.FC<IDialogProps> = ({
  isOpen,
  onClose,
  mode = "ADD",
  onSubmitHandler,
  defaultValues,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CompanyFormData>({
    resolver: yupResolver(companySchema),
    defaultValues,
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: CompanyFormData) => {
    if (mode === "EDIT") {
      data.id = (defaultValues as CompanyFormData).id;
    }
    onSubmitHandler(data);
    reset();
  };

  if (!isOpen || mode === "DELETE") return null;

  return (
    <div className={styles.dialogOverlay}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={styles.dialogBox}
      >
        <div className={styles.dialogHeader}>
          <h2>
            {mode === "ADD" ? "Register Company" : "Edit Company Details"}
          </h2>
          <button className={styles.closeBtn} onClick={() => onClose()}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            name="name"
            label="Company Name"
            type="text"
            register={register}
            errors={errors}
            required
          />

          <Input
            name="hrName"
            label="HR Name"
            type="text"
            register={register}
            errors={errors}
            required
          />

          <Input
            name="email"
            label="HR Email"
            type="email"
            register={register}
            errors={errors}
            required
          />

          <Input
            name="phone"
            label="Phone"
            type="text"
            register={register}
            errors={errors}
            required
          />

          <Button type="submit" buttonType="primary" title="Submit" />
        </form>
      </motion.div>
    </div>
  );
};

export default Manipulate;
