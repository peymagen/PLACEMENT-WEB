import React from "react";
import { motion } from "framer-motion";
import styles from "./register.module.css";
import Button from "../../components/Button";

const DeleteDialog: React.FC<IDeleteDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Deletion",
  message = "Are you sure you want to delete this record?",
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.backdrop}>
      <motion.div
        className={styles.dialog}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h2>{title}</h2>
        <p>{message}</p>
        <div className={styles.actions}>
          <Button
            type="button"
            onClick={onClose}
            buttonType="secondary"
            title="Cancel"
          />
          <Button
            type="button"
            onClick={onConfirm}
            buttonType="primary"
            title="Delete"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default DeleteDialog;
