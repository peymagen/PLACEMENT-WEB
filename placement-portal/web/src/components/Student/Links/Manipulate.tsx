import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

import Input from "../../../components/Input";
import Button from "../../../components/Button";
import styles from "./Links.module.css";
import Select from "../../Select";

const linkTitles = [
  "LinkedIn",
  "GitHub",
  "Portfolio",
  "Twitter",
  "Facebook",
  "Instagram",
  "Resume",
  "Other",
];

const validationSchema = yup.object().shape({
  title: yup.string().oneOf(linkTitles).required("Title is required"),
  url: yup
    .string()
    .url("Invalid URL")
    .nullable()
    .test(
      "url-or-file",
      "Either URL or file must be provided",
      function (value) {
        return !!value || !!this.parent.file;
      }
    ),
  file: yup
    .mixed<File | string>()
    .test(
      "file-or-url",
      "Either file or URL must be provided",
      function (value) {
        return !!value || !!this.parent.url;
      }
    ),
});

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mode: "ADD" | "EDIT" | "DELETE";
  defaultValues?: Partial<IFileUploadData>;
  onSubmitHandler: (data: Partial<IFileUploadData>) => void;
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
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: defaultValues?.title || "",
        url: defaultValues?.url || null,
        file: defaultValues?.file,
      });
    }
  }, [isOpen, defaultValues, reset]);

  const onSubmit = (data: Partial<IFileUploadData>) => {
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
          <h2>{mode === "EDIT" ? "Edit Document" : "Add Document"}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.formGrid}>
            <Select
              label="Title"
              name="title"
              register={register}
              errors={errors}
              required
              options={linkTitles.map((t) => ({
                label: t,
                value: t,
              }))}
            />

            <Input
              label="URL"
              name="url"
              type="url"
              placeholder="https://..."
              register={register}
              errors={errors}
            />

            <Input
              label="Upload File"
              name="file"
              type="file"
              register={register}
              errors={errors}
              setValue={setValue}
            />
          </div>

          <Button type="submit" title="Submit" buttonType="primary" />
        </form>
      </motion.div>
    </div>
  );
};

export default Manipulate;
