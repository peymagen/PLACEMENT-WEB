import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Input from "../../../components/Input";
import Textarea from "../../../components/Textarea";
import Select from "../../../components/Select";
import Button from "../../../components/Button";
import styles from "./CoCurriculum.module.css";
import { motion } from "framer-motion";
import { activityTypes } from "../../../globalValue";

const activitySchema = yup.object({
  type: yup.string().required("Activity type is required"),
  title: yup.string().required("Title is required"),
  role: yup.string().required("Role is required"),
  startDate: yup.string().required("Start date is required"),
  endDate: yup.string().required("End date is required"),
  skill: yup.string().required("Skills are required"),
  description: yup.string().required("Description is required"),
});

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mode: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<ICoCurricular>;
  onSubmitHandler: (data: Partial<ICoCurricular>) => void;
}

const ManipulateCoCurriculum: React.FC<Props> = ({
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
    resolver: yupResolver(activitySchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [isOpen, defaultValues, reset]);

  const onSubmit = (data: Partial<ICoCurricular>) => {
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
          <h2>{mode === "EDIT" ? "Edit Activity" : "Add Activity"}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
            <Select
              label="Activity Type"
              name="type"
              register={register}
              errors={errors}
              options={activityTypes.map((type) => ({
                label: type,
                value: type,
              }))}
            />

            <Input
              label="Title"
              name="title"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Role"
              name="role"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Start Date"
              type="date"
              name="startDate"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="End Date"
              type="date"
              name="endDate"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Skills"
              name="skill"
              register={register}
              errors={errors}
              required
            />
          </div>

          <Textarea
            label="Description"
            name="description"
            register={register}
            errors={errors}
            required
            rows={3}
          />

          <Button type="submit" title="Submit" buttonType="primary" />
        </form>
      </motion.div>
    </div>
  );
};

export default ManipulateCoCurriculum;
