import React, { useState, useEffect } from "react";
import styles from "./newsBox.module.css";

interface NewsBoxProps {
  data: INews[];
}

const NewsBox: React.FC<NewsBoxProps> = ({ data }) => {
  return (
    <div className={styles.newssContainer}>
      {data.map((news, index) => (
        <NewsCard key={index} news={news} />
      ))}
    </div>
  );
};

const NewsCard: React.FC<{ news: INews }> = ({ news }) => {
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (news.image instanceof File) {
      const url = URL.createObjectURL(news.image);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setImageUrl(news.image);
    }
  }, [news.image]);

  return (
    <div className={styles.newsCard}>
      <div className={styles.cardHeader}>
        <h3 className={styles.newsTitle}>{news.title}</h3>
        {imageUrl && (
          <div className={styles.imageContainer}>
            <img
              src={imageUrl}
              alt={news.title}
              className={styles.newsImage}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}
      </div>
      <div className={styles.newsContent}>
        <p className={styles.newsDescription}>{news.content}</p>
      </div>
    </div>
  );
};

export default NewsBox;
