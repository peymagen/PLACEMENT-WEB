import React, { useState, useEffect } from "react";
import styles from "./eventBox.module.css";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

interface EventBoxProps {
  data: IEvent[];
}

const EventBox: React.FC<EventBoxProps> = ({ data }) => {
  return (
    <div className={styles.eventsContainer}>
      {data.map((event, index) => (
        <EventCard key={index} event={event} />
      ))}
    </div>
  );
};

const EventCard: React.FC<{ event: IEvent }> = ({ event }) => {
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (event.image instanceof File) {
      const url = URL.createObjectURL(event.image);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setImageUrl(event.image);
    }
  }, [event.image]);

  return (
    <div className={styles.eventCard}>
      {imageUrl && (
        <div className={styles.imageContainer}>
          <img
            src={imageUrl}
            alt={event.title}
            className={styles.eventImage}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}
      <div className={styles.eventContent}>
        <h3 className={styles.eventTitle}>{event.title}</h3>
        <p className={styles.eventDescription}>{event.description}</p>
        <div className={styles.eventDetails}>
          <div className={styles.detailItem}>
            <FaCalendarAlt className={styles.detailIcon} />
            <span>{event.eventDate}</span>
          </div>
          <div className={styles.detailItem}>
            <FaMapMarkerAlt className={styles.detailIcon} />
            <span>{event.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventBox;
