import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

import Input from "../../../components/Input";
import Textarea from "../../../components/Textarea";
import Button from "../../../components/Button";
import styles from "./Positions.module.css"; // ✅ You can duplicate from CoCurriculum.module.css

const responsibilitySchema = yup.object({
  name: yup.string().required("Club / Organization name is required"),
  position: yup.string().required("Position is required"),
  startDate: yup.string().required("Start date is required"),
  endDate: yup.string().required("End date is required"),
  skill: yup.string().required("Skills are required"),
  description: yup.string().required("Description is required"),
});

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mode: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<IPositions>;
  onSubmitHandler: (data: Partial<IPositions>) => void;
}

const Manipulate: React.FC<Props> = ({
  isOpen,
  onClose,
  mode,
  defaultValues,
  onSubmitHandler,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(responsibilitySchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [isOpen, defaultValues, reset]);

  const onSubmit = (data: Partial<IPositions>) => {
    onSubmitHandler(data);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.dialogOverlay}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={styles.dialogBox}
      >
        <div className={styles.dialogHeader}>
          <h2>
            {mode === "EDIT" ? "Edit Responsibility" : "Add Responsibility"}
          </h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
            <Input
              label="Club / Organization"
              placeholder="Enter your club / organization here"
              name="name"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Position"
              placeholder="Enter your position here"
              name="position"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Start Date"
              type="date"
              placeholder="dd - mm - yyyy"
              name="startDate"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="End Date"
              type="date"
              placeholder="dd - mm - yyyy"
              name="endDate"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Skills"
              placeholder="Enter your skills here"
              name="skill"
              register={register}
              errors={errors}
              required
            />

            <Textarea
              label="Description"
              placeholder="Enter your description here"
              name="description"
              register={register}
              errors={errors}
              required
              rows={3}
            />
          </div>

          <Button type="submit" title="Submit" buttonType="primary" />
        </form>
      </motion.div>
    </div>
  );
};

export default Manipulate;
