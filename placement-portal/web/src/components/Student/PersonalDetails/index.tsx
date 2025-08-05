import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Dropzone from "react-dropzone";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import styles from "./PersonalDetail.module.css";
import { type SubmitHandler } from "react-hook-form";
// Update the import path below to the correct location of your store file if needed
import type { RootState } from "../../../store/store";
import Select from "../../Select";
import {
  BloodGroup,
  Branch,
  BranchOptions,
  Gender,
  GenderOptions,
  objectToFormData,
} from "../../../globalValue";
import Textarea from "../../Textarea";
import Checkbox from "../../Checkbox";
import { useSelector } from "react-redux";
import {
  useGetStudentDetailByIdQuery,
  usePatchStudentProfileMutation,
} from "../../../store/services/studentdetail.api";
import { useGetParentByIdQuery } from "../../../store/services/parent.api";
import { useGetAddressByIdQuery } from "../../../store/services/address.api";

interface PersonalDetailsProps {
  onNext?: () => void;
}

const PersonalDetails = ({ onNext }: PersonalDetailsProps) => {
  const today = new Date();
  const sixteenYearsAgo = new Date(
    today.getFullYear() - 16,
    today.getMonth(),
    today.getDate()
  );
  const maxDobDate = sixteenYearsAgo.toISOString().split("T")[0];

  const user = useSelector((state: RootState) => state.auth.user) as IUser;
  const { data: detailData, isLoading: detailLoading } =
    useGetStudentDetailByIdQuery(user?.id);
  const { data: parentData, isLoading: parentLoading } = useGetParentByIdQuery(
    user.id
  );
  const { data: addressData, isLoading: addressLoading } =
    useGetAddressByIdQuery(user.id);

  const [updateStudent] = usePatchStudentProfileMutation();

  // Validation Schema
  const schema: yup.ObjectSchema<IPersonalDetailsFormData> = yup
    .object()
    .shape({
      name: yup.string().required("Full name is required"),
      rollNo: yup.string().required("Roll number is required"),
      email: yup.string().email("Invalid email").required("Email is required"),
      phone: yup
        .string()
        .matches(/^[0-9]{10}$/, "Invalid phone number")
        .required(),
      objective: yup.string().required("Objective is required"),
      admissionYear: yup
        .number()
        .required("Admission year is required")
        .min(
          today.getFullYear() - 10,
          `Admission year cannot be before ${today.getFullYear() - 10}`
        )
        .max(
          today.getFullYear(),
          `Admission year cannot be after ${today.getFullYear()}`
        ),
      passingYear: yup
        .number()
        .required("Passing year is required")
        .min(
          today.getFullYear(),
          `Passing year cannot be before ${today.getFullYear()}`
        )
        .max(
          today.getFullYear() + 10,
          `Passing year cannot be after ${today.getFullYear() + 10}`
        ),
      semester: yup
        .number()
        .required("Semester is required")
        .min(1, `Semester cannot be before 1`)
        .max(8, `Semester cannot be after 8`),
      degree: yup.string().required("Degree is required"),
      branch: yup
        .string()
        .oneOf(BranchOptions, "Invalid Branch")
        .required("Branch is required"),
      dob: yup
        .string()
        .required("Date of birth is required")
        .matches(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
      gender: yup
        .string()
        .oneOf(GenderOptions, "Invalid Gender")
        .required("Gender is required"),
      bloodGroup: yup.string().required("Blood group is required"),
      fatherName: yup.string().required("Father's name is required"),
      fatherOccupation: yup.string().optional(),
      fatherPhone: yup
        .string()
        .matches(/^[0-9]{10}$/, "Invalid phone number")
        .required(),
      motherName: yup.string().required("Mother's name is required"),
      motherOccupation: yup.string().optional(),
      motherPhone: yup
        .string()
        .nullable()
        .transform((value) => (value === "" ? undefined : value))
        .matches(/^[0-9]{10}$/, "Invalid phone number")
        .notRequired(),
      permanentAddress: yup.object().shape({
        line1: yup.string().required("Address line is required"),
        city: yup.string().required("City is required"),
        state: yup.string().required("State is required"),
        country: yup.string().required("Country is required"),
        pincode: yup
          .string()
          .matches(/^\d{6}$/, "Invalid pincode")
          .required("Pincode is required"),
      }),
      sameAsPermanent: yup.boolean(),
      correspondenceAddress: yup.object({
        line1: yup
          .string()
          .test(
            "line1-required-if-not-same",
            "Line 1 is required",
            function (value) {
              // `this.options.context` has sameAsPermanent from useForm
              const sameAsPermanent = this.options.context?.sameAsPermanent;
              if (!sameAsPermanent && !value) return false;
              return true;
            }
          ),
        city: yup
          .string()
          .test(
            "city-required-if-not-same",
            "City is required",
            function (value) {
              const sameAsPermanent = this.options.context?.sameAsPermanent;
              if (!sameAsPermanent && !value) return false;
              return true;
            }
          ),
        state: yup
          .string()
          .test(
            "state-required-if-not-same",
            "State is required",
            function (value) {
              const sameAsPermanent = this.options.context?.sameAsPermanent;
              if (!sameAsPermanent && !value) return false;
              return true;
            }
          ),
        country: yup
          .string()
          .test(
            "country-required-if-not-same",
            "Country is required",
            function (value) {
              const sameAsPermanent = this.options.context?.sameAsPermanent;
              if (!sameAsPermanent && !value) return false;
              return true;
            }
          ),
        pincode: yup
          .string()
          .test(
            "pincode-required-if-not-same",
            "Pincode is required and must be 6 digits",
            function (value) {
              const sameAsPermanent = this.options.context?.sameAsPermanent;
              if (!sameAsPermanent) {
                return !!value && /^\d{6}$/.test(value);
              }
              return true;
            }
          ),
      }),
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<IPersonalDetailsFormData>({
    context: { sameAsPermanent: false },
    resolver: yupResolver(
      schema
    ) as import("react-hook-form").Resolver<IPersonalDetailsFormData>,
  });

  useEffect(() => {
    const defaultValues: IPersonalDetailsFormData = {
      ...user,
      ...detailData?.data,
    };

    if (!detailLoading && !parentLoading && !addressLoading) {
      if (parentData?.data) {
        parentData.data.map((parent: IParent) => {
          const relationNameKey =
            `${parent.relation}Name` as keyof IPersonalDetailsFormData;
          const relationOccupationKey =
            `${parent.relation}Occupation` as keyof IPersonalDetailsFormData;
          const relationPhoneKey =
            `${parent.relation}Phone` as keyof IPersonalDetailsFormData;
          (defaultValues[relationNameKey] as string) = parent.name;
          (defaultValues[relationOccupationKey] as string) = parent.occupation;
          (defaultValues[relationPhoneKey] as string) = parent.phone;
        });
      }

      if (addressData?.data) {
        defaultValues.permanentAddress = {
          ...addressData.data.filter(
            (d: IAddress) => d.type === "PERMANENT"
          )[0],
        };
        defaultValues.correspondenceAddress = {
          ...addressData.data.filter((d: IAddress) => d.type === "CURRENT")[0],
        };
        if (
          defaultValues?.correspondenceAddress &&
          defaultValues.permanentAddress.line1 ===
            defaultValues?.correspondenceAddress.line1 &&
          defaultValues.permanentAddress.pincode ===
            defaultValues?.correspondenceAddress.pincode
        ) {
          defaultValues.sameAsPermanent = true;
        }
      }
    }
    reset(defaultValues);
  }, [
    user,
    detailData,
    detailLoading,
    parentData,
    parentLoading,
    addressData,
    addressLoading,
    reset,
  ]);

  const [image, setProfilePic] = React.useState<File | null>(null);
  const sameAsPermanent = watch("sameAsPermanent");

  const permanentAddress = watch("permanentAddress");

  React.useEffect(() => {
    if (sameAsPermanent) {
      setValue("correspondenceAddress", permanentAddress);
    }
  }, [sameAsPermanent, permanentAddress, setValue]);

  const onSubmit: SubmitHandler<IPersonalDetailsFormData> = async (data) => {
    const payload = objectToFormData({ ...data, image });
    const res = await updateStudent({
      updatedStudentDetail: payload,
      id: user.id,
    }).unwrap();
    if (!onNext) return;

    if (res.success) onNext();
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <h2 className={styles.header2}>Personal Details</h2>
        <div className={styles.flexSections}>
          <div className={styles.formSection}>
            <h3>Basic Information</h3>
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
                label="Roll Number"
                name="rollNo"
                type="text"
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Phone"
                name="phone"
                type="number"
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Date of Birth"
                name="dob"
                type="date"
                register={register}
                errors={errors}
                max={maxDobDate}
                required
              />
              <Select
                label="Gender"
                name="gender"
                options={Object.entries(Gender).map(([key, value]) => ({
                  label: value,
                  value: key,
                }))}
                register={register}
                errors={errors}
                required
              />
              <Select
                label="Blood Group"
                name="bloodGroup"
                options={Object.values(BloodGroup).map((data) => ({
                  label: data,
                  value: data,
                }))}
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Admission Year"
                name="admissionYear"
                type="number"
                min={String(today.getFullYear() - 10)}
                max={String(today.getFullYear())}
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Passing Year"
                name="passingYear"
                type="number"
                min={String(today.getFullYear())}
                max={String(today.getFullYear() + 10)}
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Semester"
                name="semester"
                type="number"
                min="1"
                max="8"
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Degree"
                name="degree"
                type="text"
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
          </div>

          <div className={styles.formSection}>
            <h3>Profile Picture</h3>
            <Dropzone
              onDrop={(acceptedFiles) => setProfilePic(acceptedFiles[0])}
            >
              {({ getRootProps, getInputProps }) => (
                <div {...getRootProps()} className={styles.dropzone}>
                  <input {...getInputProps()} />
                  <p>Drag 'n' drop profile picture here, or click to select</p>
                  {image && <p>Selected: {image.name}</p>}
                </div>
              )}
            </Dropzone>
          </div>
        </div>
        <div className={styles.formSection}>
          <h3>Career Objective</h3>
          <Textarea
            label="Objective"
            name="objective"
            register={register}
            errors={errors}
            required
          />
        </div>

        <div className={styles.formSection}>
          <h3>Parents Details</h3>
          <div className={styles.formGrid}>
            <Input
              label="Father's Name"
              type="text"
              name="fatherName"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Father's Occupation"
              type="text"
              name="fatherOccupation"
              register={register}
              errors={errors}
            />
            <Input
              label="Father's Phone"
              type="number"
              name="fatherPhone"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Mother's Name"
              type="text"
              name="motherName"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Mother's Occupation"
              type="text"
              name="motherOccupation"
              register={register}
              errors={errors}
            />
            <Input
              label="Mother's Phone"
              type="number"
              name="motherPhone"
              register={register}
              errors={errors}
            />
          </div>
        </div>

        <div className={styles.formSection}>
          <h3>Address Details</h3>
          <Checkbox
            name="sameAsPermanent"
            register={register}
            label="Correspondence address same as permanent"
          />

          <h4>Permanent Address</h4>
          <div className={styles.formGrid}>
            <Input
              label="Address Line 1"
              type="text"
              name="permanentAddress.line1"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="City"
              type="text"
              name="permanentAddress.city"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="State"
              type="text"
              name="permanentAddress.state"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Country"
              type="text"
              name="permanentAddress.country"
              register={register}
              errors={errors}
              required
            />
            <Input
              label="Pincode"
              type="number"
              name="permanentAddress.pincode"
              register={register}
              errors={errors}
              required
            />
          </div>

          {!sameAsPermanent && (
            <>
              <h4>Correspondence Address</h4>
              <div className={styles.formGrid}>
                <Input
                  label="Address Line 1"
                  type="text"
                  name="correspondenceAddress.line1"
                  register={register}
                  errors={errors}
                />
                <Input
                  label="City"
                  type="text"
                  name="correspondenceAddress.city"
                  register={register}
                  errors={errors}
                />
                <Input
                  label="State"
                  type="text"
                  name="correspondenceAddress.state"
                  register={register}
                  errors={errors}
                />
                <Input
                  label="Country"
                  type="text"
                  name="correspondenceAddress.country"
                  register={register}
                  errors={errors}
                />
                <Input
                  label="Pincode"
                  type="number"
                  name="correspondenceAddress.pincode"
                  register={register}
                  errors={errors}
                />
              </div>
            </>
          )}
        </div>

        <div className={styles.formActions}>
          <Button type="submit" title={!onNext ? "Save" : "Next"} />
        </div>
      </form>
    </div>
  );
};

export default PersonalDetails;
