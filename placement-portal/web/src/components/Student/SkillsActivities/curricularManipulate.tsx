import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

import Button from "../../../components/Button";
import styles from "./Skills.module.css";
import Textarea from "../../Textarea";

const activitySchema = yup.object({
  description: yup.string().required("Activity name is required"),
});

interface ActivityManipulateProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<IExtraCurricular>;
  onSubmitHandler: (data: Partial<IExtraCurricular>) => void;
}

const ExtraCurricularManipulate: React.FC<ActivityManipulateProps> = ({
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
    resolver: yupResolver(activitySchema),
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: Partial<IExtraCurricular>) => {
    onSubmitHandler(data);
    reset();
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
            {mode === "ADD" ? "Add Extra Curricular" : "Edit Extra Curricular"}
          </h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Textarea
            label="Activity"
            name="description"
            register={register}
            errors={errors}
            required
          />
          <Button type="submit" title="Submit" />
        </form>
      </motion.div>
    </div>
  );
};

export default ExtraCurricularManipulate;
