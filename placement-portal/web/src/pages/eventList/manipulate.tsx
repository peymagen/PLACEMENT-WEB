import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";
import Dropzone from "react-dropzone";
import styles from "./event.module.css";
import Input from "../../components/Input";
import Button from "../../components/Button";

type EventFormFields = Omit<
  IEvent,
  "id" | "status" | "createdOn" | "updatedOn"
>;

const eventSchema = yup.object({
  title: yup.string().required("Event title is required").max(455),
  description: yup.string().required("Description is required"),
  eventDate: yup.string().required("Event date is required"),
  location: yup.string().required("Location is required").max(855),
  image: yup
    .mixed<string | File>()
    .required("Event image is required")
    .test("file-type", "Invalid file type", (value) => {
      if (!value) return false; // must be present
      if (typeof value === "string") return true; // existing image URL is OK
      if (value instanceof File) {
        return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
      }
      return false;
    })
    .test("file-size", "File too large (max 5MB)", (value) => {
      if (!value) return false; // must be present
      if (typeof value === "string") return true;
      if (value instanceof File) {
        return value.size <= 5 * 1024 * 1024;
      }
      return false;
    }),
});

const Manipulate: React.FC<IDialogProps> = ({
  isOpen,
  onClose,
  mode = "ADD",
  defaultValues,
  onSubmitHandler,
}) => {
  const [imageFile, setImageFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<EventFormFields>({
    resolver: yupResolver(eventSchema),
    defaultValues,
  });

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setImageFile(file);
      setValue("image", file); // Update form value
    }
  };

  useEffect(() => {
    if (defaultValues && isOpen) {
      // Assert the type here
      const dv = defaultValues as { image?: File | string };

      reset(defaultValues);

      if (dv.image instanceof File) {
        setImageFile(dv.image);
      }
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: Partial<IEvent>) => {
    onSubmitHandler({ ...data, ...{ image: imageFile } });
    reset();
    setImageFile(null);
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
          <h2>{mode === "ADD" ? "Add Event" : "Edit Event"}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            name="title"
            label="Event Title"
            type="text"
            register={register}
            errors={errors}
            required
          />
          <Input
            name="description"
            label="Description"
            type="text"
            register={register}
            errors={errors}
            required
          />
          <Input
            name="eventDate"
            label="Event Date"
            type="date"
            register={register}
            errors={errors}
            required
          />
          <Input
            name="location"
            label="Location"
            type="text"
            register={register}
            errors={errors}
            required
          />

          <div className={styles.formSection}>
            <label className={styles.label}>Event Image</label>
            <Dropzone onDrop={onDrop}>
              {({ getRootProps, getInputProps }) => (
                <div {...getRootProps()} className={styles.dropzone}>
                  <input {...getInputProps()} />
                  <p>Drag 'n' drop image here, or click to select</p>
                  {imageFile && <p>Selected: {imageFile.name}</p>}
                </div>
              )}
            </Dropzone>
            {errors.image && (
              <span className={styles.error}>{errors.image?.message}</span>
            )}
          </div>

          <Button type="submit" buttonType="primary" title="Submit" />
        </form>
      </motion.div>
    </div>
  );
};

export default Manipulate;
