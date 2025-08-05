import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { motion } from "framer-motion";
import * as yup from "yup";

import Input from "../../../components/Input";
import Textarea from "../../../components/Textarea";
import Select from "../../Select";
import Button from "../../../components/Button";
import styles from "./AcademicDetails.module.css";
import { Class, ClassOptions } from "../../../globalValue";

const currentYear = new Date().getFullYear();

const gapSchema = yup.object().shape({
  afterQualification: yup
    .string()
    .oneOf(ClassOptions)
    .required("After qualification is required"),
  startYear: yup
    .number()
    .typeError("Start year must be a number")
    .min(currentYear - 30, `Start year must be after ${currentYear - 30}`)
    .max(currentYear + 5, `Start year cannot be after ${currentYear + 5}`)
    .required("Start year is required"),
  endYear: yup
    .number()
    .typeError("End year must be a number")
    .min(currentYear - 30, `End year must be after ${currentYear - 30}`)
    .max(currentYear + 5, `End year cannot be after ${currentYear + 5}`)
    .required("End year is required")
    .test(
      "is-after-start",
      "End year must be after start year",
      function (value) {
        return (
          !this.parent.startYear || !value || value >= this.parent.startYear
        );
      }
    ),
  reason: yup.string().required("Reason is required"),
});

interface GapManipulateProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<IGap>;
  onSubmitHandler: (data: Partial<IGap>) => void;
}

const GapManipulate: React.FC<GapManipulateProps> = ({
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
    formState: { errors },
  } = useForm({
    resolver: yupResolver(gapSchema),
    defaultValues: {
      afterQualification: "BACHELORS",
      startYear: currentYear - 1,
      endYear: currentYear,
      reason: "",
      ...(defaultValues && {
        afterQualification: defaultValues.afterQualification,
        startYear: defaultValues.startYear,
        endYear: defaultValues.endYear,
        reason: defaultValues.reason,
      }),
    },
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset({
        afterQualification: defaultValues.afterQualification,
        startYear: defaultValues.startYear,
        endYear: defaultValues.endYear,
        reason: defaultValues.reason,
      });
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: Partial<IGap>) => {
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
          <h2>{mode === "ADD" ? "Add Gap" : "Edit Gap"}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
            <Select
              label="After Qualification"
              name="afterQualification"
              register={register}
              errors={errors}
              options={Object.entries(Class).map(([key, value]) => ({
                label: value,
                value: key,
              }))}
              required
            />
            <Input
              label="Start Year"
              name="startYear"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="End Year"
              name="endYear"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Textarea
              label="Reason"
              name="reason"
              register={register}
              errors={errors}
              required
            />
          </div>
          <Button type="submit" title={mode === "ADD" ? "Add" : "Update"} />
        </form>
      </motion.div>
    </div>
  );
};

export default GapManipulate;
