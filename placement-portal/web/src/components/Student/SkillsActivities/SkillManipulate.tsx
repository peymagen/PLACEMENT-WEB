import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

import Input from "../../../components/Input";
import Select from "../../Select";
import Button from "../../../components/Button";
import styles from "./Skills.module.css";
import { skillTypes } from "../../../globalValue";

const skillSchema = yup.object({
  type: yup.string().required("Skill type is required"),
  name: yup.string().required("Skill name is required"),
});

interface SkillManipulateProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<ISkill>;
  onSubmitHandler: (data: ISkill) => void;
}

const SkillManipulate: React.FC<SkillManipulateProps> = ({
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
  } = useForm<ISkill>({
    resolver: yupResolver(skillSchema),
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: ISkill) => {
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
          <h2>{mode === "ADD" ? "Add Skill" : "Edit Skill"}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Select
            label="Skill Type"
            name="type"
            register={register}
            errors={errors}
            options={skillTypes.map((type) => ({ label: type, value: type }))}
            required
          />
          <Input
            label="Skill Name"
            name="name"
            type="text"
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

export default SkillManipulate;
