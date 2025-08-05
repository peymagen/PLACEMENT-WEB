import React, { useEffect, useState } from "react";
import styles from "./JobDetails.module.css";
import { useParams } from "react-router-dom";
import { useGetByJobIdQuery } from "../../store/services/job.api";
import { useGetSalaryDetailByIdQuery } from "../../store/services/salaryDetail.api";
import { useGetSelectionByIdQuery } from "../../store/services/selection.api";
import { useGetEligibleByCourseByIdQuery } from "../../store/services/eligibleByCourse.api";
import { useGetEligibleByMarksByIdQuery } from "../../store/services/eligibleByMarks.api";
import {
  Branch,
  JobType,
  type BranchKey,
  type JobTypeKey,
} from "../../globalValue";
import Button from "../../components/Button";
import CompanyProfile from "../../components/Company/Profile";
import { useCreateApplyJobMutation } from "../../store/services/jobApply.api";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

const JobDetails: React.FC = () => {
  // Mock data
  const { id: jobId } = useParams<{ id: string }>();
  const [jobData, setJobData] = useState<IJob>();

  const { data: jobDetail, isLoading: jobLoading } = useGetByJobIdQuery(jobId);

  useEffect(() => setJobData(jobDetail?.data ?? {}), [jobDetail]);
  console.log(jobDetail?.data);
  const { data: salaryDetail, isLoading: salaryLoading } =
    useGetSalaryDetailByIdQuery(jobId || 0);
  const { data: selectionDetail, isLoading: selectionLoading } =
    useGetSelectionByIdQuery(jobId || 0);
  const { data: eCourseDetail, isLoading: eCourseLoading } =
    useGetEligibleByCourseByIdQuery(jobId || 0);
  const { data: eCriteriaDetail, isLoading: eCriteriaLoading } =
    useGetEligibleByMarksByIdQuery(jobId || 0);

  const [applyJob] = useCreateApplyJobMutation();

  const user = useSelector((state: RootState) => state.auth.user) as IUser;
  const handleApply = () => {
    applyJob({ jobId: jobId, userId: user.id });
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

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Description</h2>
            <p>{jobData?.description}</p>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Medical Requirement</h2>
            <p>{jobData?.medialRequirement}</p>
          </div>
        </>
      )}

      {!salaryLoading && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Salary Details</h2>
          {salaryDetail?.data?.length > 0 ? (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>CTC</th>
                  <th>Basic</th>
                  <th>Joining Bonus</th>
                  <th>Allowance</th>
                  <th>Other</th>
                </tr>
              </thead>
              <tbody>
                {salaryDetail?.data?.map(
                  (detail: ISalaryDetail, index: number) => (
                    <tr key={index}>
                      <td>{detail.program}</td>
                      <td>{detail.ctc}</td>
                      <td>{detail.basic}</td>
                      <td>{detail.joiningBonus}</td>
                      <td>{detail.allowance}</td>
                      <td>{detail.other}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          ) : (
            <p className={styles.emptyMessage}>No salary details available</p>
          )}
        </div>
      )}
      {!selectionLoading && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Salary Details</h2>
          {selectionDetail?.data?.length > 0 ? (
            <table className={styles.table}>
              <tbody>
                {selectionDetail?.data?.map(
                  (detail: ISelectionProcess, index: number) => (
                    <tr key={index}>
                      <td>
                        {detail.step}. {detail.title}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          ) : (
            <p className={styles.emptyMessage}>No salary details available</p>
          )}
        </div>
      )}

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Eligibility</h2>
        <b>Courses:</b>
        <div className={styles.pilsBox}>
          {!eCourseLoading &&
            eCourseDetail?.data?.map((data: IEligibleCourse) => (
              <span>
                {data.degree} - {Branch?.[data.branch as BranchKey]}
              </span>
            ))}
        </div>
        <b>Criteria:</b>
        <div className={styles.pilsBox}>
          {!eCriteriaLoading &&
            eCriteriaDetail?.data?.map((data: IEligibleByMarks) => (
              <span>
                {data.name}: {data.marks}%
              </span>
            ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Company Information</h2>
        <CompanyProfile id={jobData?.userId ?? 0} />
      </div>
      <div className={styles.gaps}>
        <Button onClick={handleApply} title="Apply for the Job" />
      </div>
    </div>
  );
};

export default JobDetails;
