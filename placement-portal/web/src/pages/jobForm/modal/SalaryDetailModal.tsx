import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import Input from "../../../components/Input";
import Button from "../../../components/Button";
import Style from "../jobForm.module.css";
import Textarea from "../../../components/Textarea";
interface Props {
  open: boolean;
  onClose: () => void;
  onFormSubmit: (data: Partial<ISalaryDetail>) => void;
  defaultValues: ISalaryDetail | object;
}

const schema = yup.object().shape({
  program: yup.string().required("Program is required"),
  ctc: yup.string().required("CTC is required"),
  basic: yup.string().required("Basic is required"),
  joiningBonus: yup.string().required("Joining Bonus is required"),
  allowance: yup.string().required("Allowance is required"),
  other: yup.string().required("Other is required"),
});

const SalaryDetailModal: React.FC<Props> = ({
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

  const onSubmit = (data: Partial<ISalaryDetail>) => {
    onFormSubmit(data);
  };

  if (!open) return null;

  return (
    <div className={Style.backdrop}>
      <div className={Style.modal}>
        <h2>
          {defaultValues && Object.keys(defaultValues).length > 0
            ? "Update"
            : "Submit"}{" "}
          Salary Details
        </h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={Style.formGrid}>
            <Input
              label="Program"
              name="program"
              type="text"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="CTC"
              name="ctc"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Basic"
              name="basic"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Joining Bonus"
              name="joiningBonus"
              type="number"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Allowance"
              name="allowance"
              type="number"
              register={register}
              errors={errors}
              required
            />
          </div>
          <Textarea
            label="Other Detail"
            name="other"
            register={register}
            errors={errors}
            required
          />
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

export default SalaryDetailModal;
