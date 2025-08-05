import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./register.module.css";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { motion } from "framer-motion";
import * as yup from "yup";

const adminSchema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required")
    .matches(/^[a-zA-Z ]+$/, "Name should only contain letters"),
  position: yup
    .string()
    .required("Position is required")
    .matches(/^[a-zA-Z ]+$/, "Position should only contain letters"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),
});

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
  } = useForm<AdminFormData>({
    resolver: yupResolver(adminSchema),
    defaultValues,
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: AdminFormData) => {
    if (mode === "EDIT") {
      data.id = (defaultValues as AdminFormData).id;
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
          <h2>{mode === "ADD" ? "Register Admin" : "Edit Admin Details"}</h2>
          <button className={styles.closeBtn} onClick={() => onClose()}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            name="name"
            label="Full Name"
            type="text"
            register={register}
            errors={errors}
            required
          />

          <Input
            name="position"
            label="Position"
            type="text"
            register={register}
            errors={errors}
            required
          />

          <Input
            name="email"
            label="Email"
            type="email"
            register={register}
            errors={errors}
            required
          />

          <Input
            name="phone"
            label="Phone"
            type="tel"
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
