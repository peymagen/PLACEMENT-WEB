import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Dropzone from "react-dropzone";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import styles from "./CompanyDetail.module.css";
import { type SubmitHandler } from "react-hook-form";
import type { RootState } from "../../../store/store";
import Select from "../../Select";
import Textarea from "../../Textarea";
import { useSelector } from "react-redux";
import {
  useGetCompanyByIdQuery,
  usePatchCompanyMutation,
} from "../../../store/services/company.api";
import { objectToFormData } from "../../../globalValue";
import { useGetAddressByIdQuery } from "../../../store/services/address.api";
import { toast } from "react-toastify";

// Company type options
const CompanyTypeOptions = [
  "IT Services",
  "Product",
  "Startup",
  "Corporate",
  "Government",
  "Non-Profit",
  "Other",
];

// Company size options
const CompanySizeOptions = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1001-5000 employees",
  "5000+ employees",
];

interface CompanyDetailsProps {
  onNext?: () => void;
  onPrev?: () => void;
}

const CompanyDetails = ({ onNext }: CompanyDetailsProps) => {
  const user = useSelector((state: RootState) => state.auth.user) as IUser;
  const { data: companyData, isLoading: companyLoading } =
    useGetCompanyByIdQuery(user?.id);

  const { data: addressData, isLoading: addressLoading } =
    useGetAddressByIdQuery(user.id);

  const [updateCompany] = usePatchCompanyMutation();

  const today = new Date();
  // Validation Schema
  const schema = yup
    .object({
      name: yup.string().required(),
      logo: yup.mixed<File>().nullable(),
      url: yup.string().nullable(),
      type: yup.string().nullable(),
      description: yup.string().nullable(),
      estd: yup.string().nullable(),
      size: yup.string().nullable(),
      address: yup.object({
        line1: yup.string().required(),
        line2: yup.string().nullable(),
        city: yup.string().required(),
        state: yup.string().required(),
        country: yup.string().required(),
        pincode: yup.string().required(),
      }),
    })
    .required() as yup.ObjectSchema<Partial<ICompanyDetailsFormData>>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Partial<ICompanyDetailsFormData>>({
    resolver: yupResolver(schema),
  });

  const [logo, setLogo] = React.useState<File | null>(null);

  useEffect(() => {
    let initialData: Partial<ICompanyDetailsFormData> = {
      name: "",
      logo: null,
      url: null,
      type: null,
      description: null,
      estd: null,
      size: null,
      address: {},
    };
    if (!companyLoading) {
      initialData = { ...initialData, ...companyData?.data };
    }
    if (!addressLoading && addressData?.data) {
      initialData.address = {
        ...addressData.data.filter((d: IAddress) => d.type === "PERMANENT")[0],
      };
    }
    reset(initialData);
  }, [addressData, addressLoading, companyData, companyLoading, reset, user]);

  const onSubmit: SubmitHandler<Partial<ICompanyDetailsFormData>> = async (
    data
  ) => {
    console.log(data);
    const payload = objectToFormData({ ...data, logo });
    const res = await updateCompany({
      updatedCompanyDetail: payload,
      id: data.id,
    }).unwrap();

    toast.success(res.message || "Company details updated successfully");

    if (!onNext) return;

    if (res.success) onNext();
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <h2 className={styles.header2}>Company Details</h2>
        <div className={styles.flexSections}>
          <div className={styles.formSection}>
            <h3>Basic Information</h3>
            <div className={styles.formGrid}>
              <Input
                label="Company Name"
                name="name"
                type="text"
                register={register}
                errors={errors}
                required
              />
              <Input
                label="Website URL"
                name="url"
                type="url"
                register={register}
                errors={errors}
              />
              <Select
                label="Company Type"
                name="type"
                options={CompanyTypeOptions.map((type) => ({
                  label: type,
                  value: type,
                }))}
                register={register}
                errors={errors}
              />
              <Input
                label="Year Established"
                name="estd"
                type="text"
                placeholder="YYYY"
                min={String(today.getFullYear() - 100)}
                max={String(today.getFullYear())}
                register={register}
                errors={errors}
              />
              <Select
                label="Company Size"
                name="size"
                options={CompanySizeOptions.map((size) => ({
                  label: size,
                  value: size,
                }))}
                register={register}
                errors={errors}
              />
            </div>
          </div>

          <div className={styles.formSection}>
            <h3>Company Logo</h3>
            <Dropzone onDrop={(acceptedFiles) => setLogo(acceptedFiles[0])}>
              {({ getRootProps, getInputProps }) => (
                <div {...getRootProps()} className={styles.dropzone}>
                  <input {...getInputProps()} />
                  <p>Drag 'n' drop company logo here, or click to select</p>
                  {logo && <p>Selected: {logo.name}</p>}
                </div>
              )}
            </Dropzone>
          </div>
        </div>

        <div className={styles.formSection}>
          <h3>Company Description</h3>
          <Textarea
            label="Description"
            name="description"
            register={register}
            errors={errors}
            rows={5}
          />
        </div>

        <div className={styles.formSection}>
          <h3>Company Address</h3>
          <div className={styles.formGrid}>
            <Input
              label="Address Line 1"
              type="text"
              name="address.line1"
              register={register}
              errors={errors}
            />
            <Input
              label="City"
              type="text"
              name="address.city"
              register={register}
              errors={errors}
            />
            <Input
              label="State"
              type="text"
              name="address.state"
              register={register}
              errors={errors}
            />
            <Input
              label="Country"
              type="text"
              name="address.country"
              register={register}
              errors={errors}
            />
            <Input
              label="Pincode"
              type="number"
              name="address.pincode"
              register={register}
              errors={errors}
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <Button type="submit" title={!onNext ? "Save" : "Next"} />
        </div>
      </form>
    </div>
  );
};

export default CompanyDetails;
