import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./register.module.css";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { motion } from "framer-motion";
import * as yup from "yup";

// Validation schema
const studentSchema = yup.object().shape({
  name: yup
    .string()
    .required("Full name is required")
    .matches(/^[a-zA-Z ]+$/, "Name should only contain letters"),
  rollNo: yup
    .string()
    .required("Roll number is required")
    .matches(/^[A-Za-z0-9]+$/, "Roll number should be alphanumeric"),
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("Email is required")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email must not contain spaces"),
  dob: yup
    .string()
    .required("Date of birth is required")
    .test(
      "is-valid-date",
      "Date of birth must be a valid date",
      (value) => !!value && !isNaN(Date.parse(value))
    )
    .test("not-in-future", "Date of birth cannot be in the future", (value) => {
      if (!value) return false;
      const inputDate = new Date(value);
      const now = new Date();
      return inputDate <= now;
    })
    .test("age", "You must be at least 16 years old", (value) => {
      if (!value) return false;
      const today = new Date();
      const birthDate = new Date(value);
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }
      return age >= 16;
    }),
});

export interface StudentFormData {
  id?: number;
  name: string;
  rollNo: string;
  email: string;
  dob: string;
}

const Manipulate: React.FC<IDialogProps<StudentFormData>> = ({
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
  } = useForm<StudentFormData>({
    resolver: yupResolver(studentSchema),
    defaultValues,
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: StudentFormData) => {
    if (mode === "EDIT") {
      data.id = defaultValues.id;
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
            {mode === "ADD" ? "Register Student" : "Edit Student Details"}
          </h2>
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
            name="rollNo"
            label="Roll Number"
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
            name="dob"
            label="Date of Birth"
            type="date"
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
