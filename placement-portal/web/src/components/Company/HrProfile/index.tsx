import { useEffect, useState } from "react";
import styles from "./Profile.module.css";
import { useGetHrByIdQuery } from "../../../store/services/hr.api";

const HrProfile = ({ id }: { id: number }) => {
  const [contact, setContact] = useState<IHrDetailsFormData>();

  const { data, isLoading } = useGetHrByIdQuery(id);

  useEffect(() => {
    setContact(data?.data);
  }, [data]);
  if (!isLoading)
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h4>Contact Information</h4>
          <h2 className={styles.name}>{contact?.name}</h2>
        </div>

        <div className={styles.meta}>
          {contact?.position && (
            <span className={styles.metaItem}>
              <strong>Position:</strong> {contact?.position}
            </span>
          )}
          {contact?.phone && (
            <span className={styles.metaItem}>
              <strong>Phone:</strong> {contact?.phone}
            </span>
          )}
          {contact?.email && (
            <span className={styles.metaItem}>
              <strong>Email:</strong> {contact?.email}
            </span>
          )}
        </div>
      </div>
    );
};

export default HrProfile;
