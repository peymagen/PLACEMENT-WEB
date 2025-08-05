import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import Style from "../jobForm.module.css";

interface Props {
  open: boolean;
  onClose: () => void;
  onFormSubmit: (data: Partial<ISelectionProcess>) => void;
  defaultValues: ISelectionProcess | object;
}

const schema = yup.object().shape({
  step: yup
    .number()
    .typeError("Step must be a number")
    .required("Step is required"),
  title: yup.string().required("Title is required"),
});

const SelectionProcessModal: React.FC<Props> = ({
  open,
  onClose,
  onFormSubmit,
  defaultValues,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = async (formData: Partial<ISelectionProcess>) => {
    try {
      await onFormSubmit(formData);
      reset();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  if (!open) return null;

  return (
    <div className={Style.backdrop}>
      <div className={Style.modal}>
        <h2>
          {defaultValues && Object.keys(defaultValues).length > 0
            ? "Update"
            : "Submit"}{" "}
          Selection Process
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={Style.formGrid}>
            <Input
              label="Step Number"
              name="step"
              type="text"
              placeholder="E.g., 1, 2, 3"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Step Title"
              name="title"
              type="text"
              placeholder="E.g., Written Test, Interview"
              register={register}
              errors={errors}
              required
            />
          </div>

          <div className={Style.buttonGroup}>
            <Button
              type="button"
              buttonType="secondary"
              onClick={() => {
                onClose();
                reset({});
              }}
              title="Close"
            />
            <Button type="submit" title="Submit" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default SelectionProcessModal;
