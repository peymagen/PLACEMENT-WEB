import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import Style from "../jobForm.module.css";
import Select from "../../../components/Select";
import { Branch } from "../../../globalValue";

interface Props {
  open: boolean;
  onClose: () => void;
  onFormSubmit: (data: Partial<IEligibleCourse>) => void;
  defaultValues: IEligibleCourse | object;
}

const schema = yup.object().shape({
  degree: yup.string().required("Degree is required"),
  branch: yup.string().required("Branch is required"),
});

const EligibleByCourseModal: React.FC<Props> = ({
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

  const onSubmit = async (formData: Partial<IEligibleCourse>) => {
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
          Eligible Courses
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className={Style.formContainer}>
          <div className={Style.formGrid}>
            <Input
              label="Degree"
              name="degree"
              type="text"
              placeholder="E.g., B.Tech, MCA, B.Sc"
              register={register}
              errors={errors}
              required
            />
            <Select
              label="Branch"
              name="branch"
              options={Object.entries(Branch).map(([key, value]) => ({
                label: value,
                value: key,
              }))}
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

export default EligibleByCourseModal;
