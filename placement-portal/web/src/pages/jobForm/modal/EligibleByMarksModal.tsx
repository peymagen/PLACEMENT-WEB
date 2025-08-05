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
  onFormSubmit: (data: Partial<IEligibleByMarks>) => void;
  defaultValues: IEligibleByMarks | object;
}

const schema = yup.object().shape({
  name: yup.string().required("Criteria name is required"),
  marks: yup
    .number()
    .typeError("Must be a valid number")
    .required("Minimum marks are required")
    .min(0, "Cannot be negative")
    .max(100, "Cannot exceed 100"),
});

const EligibleByMarksModal: React.FC<Props> = ({
  open,
  onClose,
  onFormSubmit,
  defaultValues,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = async (formData: Partial<IEligibleByMarks>) => {
    try {
      await onFormSubmit(formData);
      reset();
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  if (!open) return null;

  return (
    <div className={Style.backdrop}>
      <div className={Style.modal}>
        <h2>
          {defaultValues && Object.keys(defaultValues).length > 0
            ? "Update"
            : "Add"}{" "}
          Eligibility by Marks
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={Style.formGrid}>
            <Input
              label="Criteria Name"
              name="name"
              type="text"
              placeholder="E.g., Minimum CGPA, Cutoff Marks"
              register={register}
              errors={errors}
              required
            />

            <Input
              label="Minimum Marks"
              name="marks"
              type="number"
              placeholder="0-100"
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
              disabled={isSubmitting}
            />
            <Button type="submit" title="Submit" disabled={isSubmitting} />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EligibleByMarksModal;
