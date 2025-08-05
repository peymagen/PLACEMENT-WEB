import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

import Input from "../../../components/Input";
import Select from "../../Select";
import Button from "../../../components/Button";
import styles from "./AcademicDetails.module.css";
import { Class, ClassOptions } from "../../../globalValue";

const currentYear = new Date().getFullYear();

const academicSchema = yup.object().shape({
  class: yup.string().oneOf(ClassOptions).required("Class is required"),
  specialization: yup.string().required("Specialization name is required"),
  institute: yup.string().required("Institute name is required"),
  board: yup.string().required("Board is required"),
  yoj: yup
    .number()
    .min(currentYear - 30, `Year must be after ${currentYear - 30}`)
    .max(currentYear + 5, `Year cannot be after ${currentYear + 5}`)
    .required("Joining year is required"),
  yop: yup
    .number()
    .min(currentYear - 30, `Year must be after ${currentYear - 30}`)
    .max(currentYear + 5, `Year cannot be after ${currentYear + 5}`)
    .required("Passing year is required")
    .test(
      "is-after-yoj",
      "Passing year must be after joining year",
      function (value) {
        return !this.parent.yoj || !value || value >= this.parent.yoj;
      }
    ),
  percentage: yup
    .number()
    .min(0, "Percentage cannot be less than 0")
    .max(100, "Percentage cannot be more than 100")
    .required("Percentage is required"),
  certificate: yup
    .mixed<File | string>() // Only allow File or string types
    .notRequired() // Makes the field optional
    .test("file-type", "Invalid file type", (value) => {
      // Handle empty/undefined case
      if (!value) return true;

      // Handle string case (existing file paths)
      if (typeof value === "string") return true;

      // Handle File object case
      if (value instanceof File) {
        const validTypes = [
          "application/pdf",
          "image/jpeg",
          "image/png",
          "image/jpg",
        ];
        return validTypes.includes(value.type);
      }

      return false;
    })
    .test("file-size", "File too large (max 5MB)", (value) => {
      // Handle empty/undefined/string case
      if (!value || typeof value === "string") return true;

      // Handle File object case
      if (value instanceof File) {
        return value.size <= 5 * 1024 * 1024; // 5MB
      }

      return false;
    }),
});

interface AcademicManipulateProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<IAcademic>;
  onSubmitHandler: (data: Partial<IAcademic>) => void;
}

const AcademicManipulate: React.FC<AcademicManipulateProps> = ({
  isOpen,
  onClose,
  mode = "ADD",
  defaultValues,
  onSubmitHandler,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(academicSchema),
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: Partial<IAcademic>) => {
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
            {mode === "ADD" ? "Add Academic Record" : "Edit Academic Record"}
          </h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
            <Select
              label="Class"
              name="class"
              register={register}
              errors={errors}
              options={Object.entries(Class).map(([key, value]) => ({
                label: value,
                value: key,
              }))}
              required
            />
            <Input
              label="Specialization"
              name="specialization"
              type="text"
              register={register}
              errors={errors}
            />
            <Input
              label="Institute"
              name="institute"
              type="text"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Board"
              name="board"
              type="text"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Year of Joining"
              name="yoj"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Year of Passing"
              name="yop"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Percentage"
              name="percentage"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Certificate"
              name="certificate"
              type="file"
              setValue={setValue}
              register={register}
              errors={errors}
            />
          </div>
          <Button type="submit" title={mode === "ADD" ? "Add" : "Update"} />
        </form>
      </motion.div>
    </div>
  );
};

export default AcademicManipulate;
