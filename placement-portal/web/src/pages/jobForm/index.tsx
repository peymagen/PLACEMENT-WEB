import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./jobForm.module.css";

import Input from "../../components/Input";
import Button from "../../components/Button";

import SalaryDetailModal from "./modal/SalaryDetailModal";
import SelectionProcessModal from "./modal/SelectionProcess";
import EligibleByCourseModal from "./modal/EligibleByCourseModal";
import EligibleByMarksModal from "./modal/EligibleByMarksModal";
import { DataTable } from "../../components/DataTable";
import {
  useCreateSalaryDetailMutation,
  useGetSalaryDetailByIdQuery,
  useUpdateSalaryDetailMutation,
} from "../../store/services/salaryDetail.api";
import Textarea from "../../components/Textarea";
import {
  useCreateSelectionMutation,
  useGetSelectionByIdQuery,
} from "../../store/services/selection.api";
import {
  useCreateEligibleByCourseMutation,
  useGetEligibleByCourseByIdQuery,
  useUpdateEligibleByCourseMutation,
} from "../../store/services/eligibleByCourse.api";
import {
  useCreateEligibleByMarksMutation,
  useGetEligibleByMarksByIdQuery,
  useUpdateEligibleByMarksMutation,
} from "../../store/services/eligibleByMarks.api";
import {
  useCreateJobMutation,
  useGetByJobIdQuery,
  useGetNextJobIdQuery,
  useUpdateJobMutation,
} from "../../store/services/job.api";
import { toast } from "react-toastify";
import { JobType } from "../../globalValue";
import Select from "../../components/Select";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { useParams } from "react-router-dom";

const schema = yup.object({
  title: yup.string().required(),
  description: yup.string().required(),
  type: yup.string().required(),
  designation: yup.string().required(),
  startDate: yup.string().required(),
  endDate: yup.string().required(),
  location: yup.string().required(),
  tentative: yup.number().required(),
  medialRequirement: yup.string().required(),
});

const JobForm: React.FC = () => {
  const { data: nextJob } = useGetNextJobIdQuery(undefined);
  const { id } = useParams<{ id: string }>();
  const jobId = useMemo(() => (id ? id : nextJob?.data?.id), [nextJob, id]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const {
    data: jobDetail,
    isLoading: jobLoading,
    refetch: jobReset,
  } = useGetByJobIdQuery(jobId);
  const {
    data: salaryDetail,
    isLoading: salaryLoading,
    refetch: salaryReset,
  } = useGetSalaryDetailByIdQuery(jobId || 0);
  const {
    data: selectionDetail,
    isLoading: selectionLoading,
    refetch: selectionReset,
  } = useGetSelectionByIdQuery(jobId || 0);
  const {
    data: eCourseDetail,
    isLoading: eCourseLoading,
    refetch: eCourseReset,
  } = useGetEligibleByCourseByIdQuery(jobId || 0);
  const {
    data: eCriteriaDetail,
    isLoading: eCriteriaLoading,
    refetch: eCriteriaReset,
  } = useGetEligibleByMarksByIdQuery(jobId || 0);

  const [defaultValues, setDefaultValues] = useState({});

  const [openModal, setOpenModal] = useState<null | string>(null);

  const fetchSalaryFromServer = useCallback(() => {
    return Promise.resolve({
      data: salaryDetail?.data || [],
    });
  }, [salaryDetail]);

  const fetchSelectionFromServer = useCallback(() => {
    return Promise.resolve({
      data: selectionDetail?.data || [],
    });
  }, [selectionDetail]);

  const fetchECourseFromServer = useCallback(() => {
    return Promise.resolve({
      data: eCourseDetail?.data || [],
    });
  }, [eCourseDetail]);

  const fetchCriteriaFromServer = useCallback(() => {
    return Promise.resolve({
      data: eCriteriaDetail?.data || [],
    });
  }, [eCriteriaDetail]);

  useEffect(() => {
    if (!jobLoading) reset(jobDetail.data);
  }, [jobDetail, jobId, jobLoading, reset]);

  const [insertSalary] = useCreateSalaryDetailMutation();
  const [updateSalary] = useUpdateSalaryDetailMutation();
  const [insertSelection] = useCreateSelectionMutation();
  const [updateSelection] = useUpdateSalaryDetailMutation();
  const [insertECourse] = useCreateEligibleByCourseMutation();
  const [updateECourse] = useUpdateEligibleByCourseMutation();
  const [insertECriteria] = useCreateEligibleByMarksMutation();
  const [updateECriteria] = useUpdateEligibleByMarksMutation();
  const [insertJob] = useCreateJobMutation();
  const [updateJob] = useUpdateJobMutation();
  const user = useSelector((state: RootState) => state.auth.user) as IUser;

  const onSalarySubmit = async (formData: Partial<ISalaryDetail>) => {
    try {
      formData.jobId = Number(jobId);
      const query =
        defaultValues && Object.keys(defaultValues).length > 0
          ? updateSalary
          : insertSalary;
      const res = await query(formData).unwrap();
      toast.success(res.message || "Salary Updated");
      setDefaultValues({});
      setOpenModal(null);
      salaryReset();
    } catch (error) {
      toast.error("Failed to add salary detail");
      console.error("Error adding salary detail:", error);
    }
  };

  const onSelectionSubmit = async (formData: Partial<ISelectionProcess>) => {
    try {
      formData.jobId = Number(jobId);
      const query =
        defaultValues && Object.keys(defaultValues).length > 0
          ? updateSelection
          : insertSelection;
      const res = await query(formData).unwrap();
      toast.success(res.message || "Selection Updated");
      setOpenModal(null);
      selectionReset();
    } catch (error) {
      toast.error("Failed to add selection detail");
      console.error("Error adding selection detail:", error);
    }
  };

  const onECourseSubmit = async (formData: Partial<IEligibleCourse>) => {
    try {
      formData.jobId = Number(jobId);
      const query =
        defaultValues && Object.keys(defaultValues).length > 0
          ? updateECourse
          : insertECourse;
      const res = await query(formData).unwrap();
      toast.success(res.message || "Eligible Updated");
      setOpenModal(null);
      eCourseReset();
    } catch (error) {
      toast.error("Failed to add eligible course");
      console.error("Error adding eligible course:", error);
    }
  };

  const onECriteriaSubmit = async (formData: Partial<IEligibleByMarks>) => {
    try {
      formData.jobId = Number(jobId);
      const query =
        defaultValues && Object.keys(defaultValues).length > 0
          ? updateECriteria
          : insertECriteria;
      const res = await query(formData).unwrap();
      toast.success(res.message || "Eligibility Updated");
      setOpenModal(null);
      eCriteriaReset();
    } catch (error) {
      toast.error("Failed to add eligibility criteria");
      console.error("Error adding eligibility criteria:", error);
    }
  };

  const onJobSubmit = async (formData: Partial<IJob>) => {
    try {
      formData.id = Number(jobId);
      formData.userId = user.id;
      const query =
        defaultValues && Object.keys(defaultValues).length > 0
          ? updateJob
          : insertJob;
      const res = await query(formData).unwrap();
      toast.success(res.message || "Job Added");
      jobReset();
    } catch (error) {
      toast.error("Failed to add job");
      console.error("Error adding job:", error);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onJobSubmit)} className={styles.form}>
        <h2 className={styles.header2}>
          {id ? "Edit" : "Add"} Job Opportunity
        </h2>
        <div className={styles.formGrid}>
          <div>
            <Input
              label="Title"
              name="title"
              type="text"
              register={register}
              errors={errors}
              required
            />
          </div>

          <div>
            <Select
              label="Type"
              name="type"
              options={Object.entries(JobType).map(([key, value]) => ({
                label: value,
                value: key,
              }))}
              register={register}
              errors={errors}
            />
          </div>

          <div>
            <Input
              label="Designation"
              name="designation"
              type="text"
              register={register}
              errors={errors}
              required
            />
          </div>

          <div>
            <Input
              label="Start Date"
              name="startDate"
              type="date"
              register={register}
              errors={errors}
              required
            />
          </div>

          <div>
            <Input
              label="End Date"
              name="endDate"
              type="date"
              register={register}
              errors={errors}
              required
            />
          </div>

          <div>
            <Input
              label="Location"
              name="location"
              type="text"
              register={register}
              errors={errors}
              required
            />
          </div>

          <div>
            <Input
              label="Tentative"
              name="tentative"
              type="text"
              register={register}
              errors={errors}
              required
            />
          </div>
        </div>
        <div className={styles.row}>
          <div>
            <Textarea
              label="Description"
              name="description"
              register={register}
              errors={errors}
              required
            />
          </div>
          <div>
            <Textarea
              label="Medical Requirement"
              name="medialRequirement"
              register={register}
              errors={errors}
              required
            />
          </div>
        </div>
        <div>
          <div className={styles.header}>
            <h3>Salary Detail</h3>
            <Button
              type="button"
              onClick={() => setOpenModal("salary")}
              title="+ Salary Detail"
            />
          </div>
          <DataTable
            fetchData={fetchSalaryFromServer}
            columns={[
              { label: "Program", accessor: "program" },
              { label: "CTC", accessor: "ctc" },
              { label: "Basic", accessor: "basic" },
              { label: "Joining Bonus", accessor: "joiningBonus" },
              { label: "Allowance", accessor: "allowance" },
              { label: "Other", accessor: "other" },
            ]}
            loading={salaryLoading}
            actions={[
              {
                label: "\u{270D}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("salary");
                },
              },
              {
                label: "\u{1F5D1}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("delete");
                },
              },
            ]}
            isSearch={false}
            isNavigate={false}
            isExport={false}
          />
        </div>
        <div>
          <div className={styles.header}>
            <h3>Selection Process</h3>
            <Button
              type="button"
              onClick={() => setOpenModal("selection")}
              title="+ Selection Process"
            />
          </div>
          <DataTable
            fetchData={fetchSelectionFromServer}
            columns={[
              { label: "Step", accessor: "step" },
              { label: "Title", accessor: "title" },
            ]}
            loading={selectionLoading}
            actions={[
              {
                label: "\u{270D}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("selection");
                },
              },
              {
                label: "\u{1F5D1}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("delete");
                },
              },
            ]}
            isSearch={false}
            isNavigate={false}
            isExport={false}
          />
        </div>
        <div>
          <div className={styles.header}>
            <h3>Eligible Courses</h3>
            <Button
              type="button"
              onClick={() => setOpenModal("course")}
              title="+ Eligible Course"
            />
          </div>
          <DataTable
            fetchData={fetchECourseFromServer}
            columns={[
              { label: "Degree", accessor: "degree" },
              { label: "Branch", accessor: "branch" },
            ]}
            loading={eCourseLoading}
            actions={[
              {
                label: "\u{270D}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("course");
                },
              },
              {
                label: "\u{1F5D1}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("delete");
                },
              },
            ]}
            isSearch={false}
            isNavigate={false}
            isExport={false}
          />
        </div>
        <div>
          <div className={styles.header}>
            <h3>Eligble Criteria</h3>
            <Button
              type="button"
              onClick={() => setOpenModal("marks")}
              title="+ Eligble Criteria"
            />
          </div>
          <DataTable
            fetchData={fetchCriteriaFromServer}
            columns={[
              { label: "Name", accessor: "name" },
              { label: "Marks", accessor: "marks" },
            ]}
            loading={eCriteriaLoading}
            actions={[
              {
                label: "\u{270D}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("marks");
                },
              },
              {
                label: "\u{1F5D1}",
                onClick: (row) => {
                  setDefaultValues(row);
                  setOpenModal("delete");
                },
              },
            ]}
            isSearch={false}
            isNavigate={false}
            isExport={false}
          />
        </div>

        <Button type="submit" title="Submit" />
      </form>

      <SalaryDetailModal
        open={openModal === "salary"}
        onClose={() => {
          setOpenModal(null);
          setDefaultValues({});
        }}
        defaultValues={defaultValues}
        onFormSubmit={onSalarySubmit}
      />

      <SelectionProcessModal
        open={openModal === "selection"}
        onClose={() => {
          setOpenModal(null);
          setDefaultValues({});
        }}
        defaultValues={defaultValues}
        onFormSubmit={onSelectionSubmit}
      />

      <EligibleByCourseModal
        open={openModal === "course"}
        onClose={() => {
          setOpenModal(null);
          setDefaultValues({});
        }}
        defaultValues={defaultValues}
        onFormSubmit={onECourseSubmit}
      />

      <EligibleByMarksModal
        open={openModal === "marks"}
        onClose={() => {
          setOpenModal(null);
          setDefaultValues({});
        }}
        defaultValues={defaultValues}
        onFormSubmit={onECriteriaSubmit}
      />
    </div>
  );
};

export default JobForm;
