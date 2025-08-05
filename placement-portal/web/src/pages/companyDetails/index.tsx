import React from "react";
import styles from "./companyDetails.module.css";
import { useParams } from "react-router-dom";

import CompanyProfile from "../../components/Company/Profile";
import HrProfile from "../../components/Company/HrProfile";
import JobList from "../job";

const CompanyDetails: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  return (
    <div className="container">
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Company Information</h2>
        <div className={styles.row}>
          <CompanyProfile id={Number(userId)} />
          <HrProfile id={Number(userId)} />
        </div>
      </div>
      <JobList id={Number(userId)} />
    </div>
  );
};

export default CompanyDetails;
