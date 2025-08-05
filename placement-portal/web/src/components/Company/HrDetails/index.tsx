import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import styles from "./HrDetail.module.css";
import { type SubmitHandler } from "react-hook-form";
import type { RootState } from "../../../store/store";
import { useSelector } from "react-redux";
import {
  useGetHrByIdQuery,
  useUpdateHrMutation,
} from "../../../store/services/hr.api";
import { toast } from "react-toastify";

interface HrDetailsProps {
  onNext?: () => void;
  onPrev?: () => void; // Make it optional
}

const HrDetails = ({ onNext, onPrev }: HrDetailsProps) => {
  const user = useSelector((state: RootState) => state.auth.user) as IUser;
  const { data: detailData, isLoading: detailLoading } = useGetHrByIdQuery(
    user?.id
  );

  const [updateHr] = useUpdateHrMutation();

  // Validation Schema
  const schema = yup.object().shape({
    name: yup.string().required("Full name is required"),
    position: yup.string().required("Position is required"),
    phone: yup
      .string()
      .matches(/^[0-9]{10}$/, "Invalid phone number")
      .required("Phone number is required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IHrDetailsFormData>({
    resolver: yupResolver(schema),
  });

  React.useEffect(() => {
    if (!detailLoading && detailData?.data) {
      reset({
        ...detailData.data,
      });
    }
  }, [user, detailData, detailLoading, reset]);

  const onSubmit: SubmitHandler<IHrDetailsFormData> = async (data) => {
    const res = await updateHr({
      updatedHrDetail: data,
      id: user.id,
    }).unwrap();
    toast.success(res.message || "Data Updated");

    if (!onNext) return;
    if (res.success) onNext();
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <h2 className={styles.header2}>HR Details</h2>
        <div className={styles.formSection}>
          <div className={styles.formGrid}>
            <Input
              label="Full Name"
              name="name"
              type="text"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Position"
              name="position"
              type="text"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Phone"
              name="phone"
              type="tel"
              register={register}
              errors={errors}
              required
            />
          </div>
        </div>

        <div className={styles.formActions}>
          {onPrev && (
            <Button
              type="button"
              buttonType="secondary"
              title="Back"
              onClick={onPrev}
            />
          )}
          {onNext && <Button type="button" onClick={onNext} title="Submit" />}
        </div>
      </form>
    </div>
  );
};

export default HrDetails;
