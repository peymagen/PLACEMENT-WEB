import React, { useCallback, useEffect, useState } from "react";
import styles from "./JobApplied.module.css";
import { useParams } from "react-router-dom";
import { useGetByJobIdQuery } from "../../store/services/job.api";
import { useGetSelectionByIdQuery } from "../../store/services/selection.api";
import { JobType, type JobTypeKey } from "../../globalValue";
import {
  useGetApplyJobByIdQuery,
  useGetMaxStepByJobQuery,
  useUpdateBulkApplyJobMutation,
} from "../../store/services/jobApply.api";
import { DataTable } from "../../components/DataTable";
import Button from "../../components/Button";
import { toast } from "react-toastify";

const JobApplied: React.FC = () => {
  const { id: jobId } = useParams<{ id: string }>();
  const [selectedStudent, setSelectedStudent] = useState<IStudentDetail[]>([]);
  const [jobData, setJobData] = useState<IJob>();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(0);
  const [placed, setPlaced] = useState(0);
  const limit = 10;

  const { data: jobDetail, isLoading: jobLoading } = useGetByJobIdQuery(jobId);
  const { data: maxStep, refetch: maxRefetch } = useGetMaxStepByJobQuery(jobId);

  useEffect(() => setSearch(maxStep?.data?.id), [maxStep]);
  useEffect(() => setJobData(jobDetail?.data ?? {}), [jobDetail]);

  const { data: selectionDetail, isLoading: selectionLoading } =
    useGetSelectionByIdQuery(jobId || 0);

  const {
    data: listOfStudent,
    isLoading: listLoading,
    refetch,
  } = useGetApplyJobByIdQuery({
    id: jobId,
    limit,
    offset: (page - 1) * limit,
    search,
    placed,
  });

  const fetchFromServer = useCallback(
    async (params: { page?: number; search?: string } = {}) => {
      const { page = 1 } = params;

      setPage(page);

      return {
        data: listOfStudent?.data || [],
        total: listOfStudent?.total || 0,
      };
    },
    [listOfStudent]
  );

  const [updateBulk] = useUpdateBulkApplyJobMutation();

  const allSteps =
    selectionDetail?.data?.map((d: ISelectionProcess) => d.step) || [];

  const sortedSteps = allSteps.sort((a: number, b: number) => a - b);

  const nextStep =
    sortedSteps.find((step: number) => step > search) ??
    sortedSteps[sortedSteps.length - 1];

  const nextItem =
    "Move to " +
    (selectionDetail?.data?.find((d: ISelectionProcess) => d.step === nextStep)
      ?.title || "Next Step"); // Fallback if title is missing

  const updateStep = async () => {
    try {
      const users = selectedStudent.map((d) => d.userId);
      let payload = {
        users,
        step: nextStep,
        jobId: Number(jobId),
      };
      const isLastStep = allSteps[allSteps.length - 1] === nextStep;
      if (isLastStep) payload = { ...payload, ...{ placed: 1 } };
      const res: IResponse = await updateBulk(payload).unwrap();
      refetch();
      maxRefetch();
      toast.success(res.message || "Data Updated");
    } catch (error) {
      console.error("Failed to update step:", error);

      if (error && typeof error === "object" && "message" in error) {
        toast.error((error as { message: string }).message);
      } else {
        toast.error("Failed to update data");
      }
    }
  };

  const selectStatus = (e: { target: { value: string } }) => {
    const key = Number(e.target.value);

    if (key >= allSteps.length) {
      setPlaced(1);
    } else {
      setPlaced(0);
    }
    setSearch(key);
  };

  return (
    <div className="container">
      {!jobLoading && (
        <>
          <div className={styles.header}>
            <span className={styles.typeBadge}>
              {JobType[jobData?.type as JobTypeKey]}
            </span>
            <h1 className={styles.title}>{jobData?.title}</h1>
            <p className={styles.designation}>{jobData?.designation}</p>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Start Date:</span>
              <span>{jobData?.startDate}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>End Date:</span>
              <span>{jobData?.endDate}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Location:</span>
              <span>{jobData?.location}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Tentative:</span>
              <span>
                {jobData?.tentative}
                {" vacancy"}
              </span>
            </div>
          </div>
        </>
      )}
      {!listLoading && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>List of Student applied</h2>
          <div className={styles.row}>
            <select
              id="selection"
              className={styles.select}
              value={search}
              onChange={selectStatus}
            >
              <option value={0}>Please Choose the Selection Process</option>
              {!selectionLoading &&
                selectionDetail?.data?.map((data: ISelectionProcess) => (
                  <option key={data.step} value={data.step}>
                    {data.title}
                  </option>
                ))}
              <option value={selectionDetail?.data?.length}>Selected</option>
            </select>
            <Button
              disabled={
                selectedStudent.length <= 0 || allSteps.length - 1 < nextStep
              }
              title={
                allSteps[allSteps.length - 1] === allSteps[nextStep - 1]
                  ? "Select the Candidate"
                  : nextItem
              }
              onClick={updateStep}
            />
          </div>
          <DataTable
            fetchData={fetchFromServer}
            columns={[
              { label: "Name", accessor: "name" },
              { label: "Roll No.", accessor: "rollNo" },
              { label: "Email", accessor: "email" },
              { label: "Phone", accessor: "phone" },
              { label: "Gender", accessor: "gender" },
              { label: "Date of Birth", accessor: "dob" },
              { label: "Passing Year", accessor: "passingYear" },
            ]}
            loading={listLoading}
            isSearch={false}
            hasCheckbox={true}
            onSelectedRows={(selectedRows) => {
              setSelectedStudent(selectedRows as unknown as IStudentDetail[]);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default JobApplied;
