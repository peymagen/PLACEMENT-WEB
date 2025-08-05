import { useEffect, useState } from "react";
import styles from "./Profile.module.css";
import { useGetCompanyByIdQuery } from "../../../store/services/company.api";
import { Link } from "react-router-dom";

const CompanyProfile = ({ id }: { id: number }) => {
  const [organization, setOrganization] = useState<ICompanyDetailsFormData>();

  const { data, isLoading } = useGetCompanyByIdQuery(id);

  useEffect(() => {
    setOrganization(data?.data);
  }, [data]);
  if (!isLoading)
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          {organization?.logo && (
            <img
              src={organization?.logo}
              alt={`${organization?.name} logo`}
              className={styles.logo}
            />
          )}
          <h2 className={styles.name}>{organization?.name}</h2>
        </div>

        <div className={styles.meta}>
          {organization?.type && (
            <span className={styles.metaItem}>
              <strong>Type:</strong> {organization?.type}
            </span>
          )}
          {organization?.size && (
            <span className={styles.metaItem}>
              <strong>Size:</strong> {organization?.size}
            </span>
          )}
          {organization?.estd && (
            <span className={styles.metaItem}>
              <strong>Established:</strong> {organization?.estd}
            </span>
          )}
        </div>

        {organization?.description && (
          <p className={styles.description}>{organization?.description}</p>
        )}

        {organization?.url && (
          <Link
            to={organization?.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Visit Website
          </Link>
        )}
      </div>
    );
};

export default CompanyProfile;
