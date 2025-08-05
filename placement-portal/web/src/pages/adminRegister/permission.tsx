import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./register.module.css";
import Button from "../../components/Button";
import { motion } from "framer-motion";
import * as yup from "yup";
import Checkbox from "../../components/Checkbox";

// Define permission types
type Permission = "view" | "detail-view" | "add-edit" | "delete";
type Module = "dashboard" | "student" | "company" | "job" | "admin";

interface PermissionsFormData {
  id?: number;
  permission: {
    [key in Module]: IModulePermissions;
  };
}

type IPermissions = {
  admin: string;
  company: string;
  dashboard: string;
  job: string;
  student: string;
};

const defaultPermissions: { [key in Module]: IModulePermissions } = {
  dashboard: {
    view: false,
    "detail-view": false,
    "add-edit": false,
    delete: false,
  },
  student: {
    view: false,
    "detail-view": false,
    "add-edit": false,
    delete: false,
  },
  company: {
    view: false,
    "detail-view": false,
    "add-edit": false,
    delete: false,
  },
  job: {
    view: false,
    "detail-view": false,
    "add-edit": false,
    delete: false,
  },
  admin: {
    view: false,
    "detail-view": false,
    "add-edit": false,
    delete: false,
  },
};

const permissionSchema = yup.object().shape({
  permission: yup.object().shape({
    dashboard: yup.object().shape({
      view: yup.boolean().required().default(false),
      "detail-view": yup.boolean().required().default(false),
      "add-edit": yup.boolean().required().default(false),
      delete: yup.boolean().required().default(false),
    }),
    student: yup.object().shape({
      view: yup.boolean().required().default(false),
      "detail-view": yup.boolean().required().default(false),
      "add-edit": yup.boolean().required().default(false),
      delete: yup.boolean().required().default(false),
    }),
    company: yup.object().shape({
      view: yup.boolean().required().default(false),
      "detail-view": yup.boolean().required().default(false),
      "add-edit": yup.boolean().required().default(false),
      delete: yup.boolean().required().default(false),
    }),
    job: yup.object().shape({
      view: yup.boolean().required().default(false),
      "detail-view": yup.boolean().required().default(false),
      "add-edit": yup.boolean().required().default(false),
      delete: yup.boolean().required().default(false),
    }),
    admin: yup.object().shape({
      view: yup.boolean().required().default(false),
      "detail-view": yup.boolean().required().default(false),
      "add-edit": yup.boolean().required().default(false),
      delete: yup.boolean().required().default(false),
    }),
  }),
});

const PermissionManipulate: React.FC<IDialogProps<PermissionsFormData>> = ({
  isOpen,
  onClose,
  onSubmitHandler,
  defaultValues,
}) => {
  const { register, handleSubmit, reset } = useForm<PermissionsFormData>({
    resolver: yupResolver(permissionSchema),
    defaultValues: {
      permission: defaultPermissions,
    },
  });

  useEffect(() => {
    if (defaultValues && isOpen) {
      const originalPermissions =
        defaultValues.permission as unknown as IPermissions;
      const updatedPermissions: Record<string, IModulePermissions> = {};

      for (const key in originalPermissions) {
        const permissionStr =
          originalPermissions[key as keyof IPermissions].split("");
        updatedPermissions[key] = {
          view: permissionStr[0] === "1",
          "detail-view": permissionStr[1] === "1",
          "add-edit": permissionStr[2] === "1",
          delete: permissionStr[3] === "1",
        };
      }
      reset({
        permission: {
          ...defaultPermissions,
          ...updatedPermissions,
        },
      });
    }
  }, [defaultValues, isOpen, reset]);

  const onSubmit = (data: PermissionsFormData) => {
    const compactPermissions: Record<string, string> = {};
    const expandedPermissions = data.permission;

    (Object.keys(expandedPermissions) as Module[]).forEach((module) => {
      const perm = expandedPermissions[module];
      compactPermissions[module] = [
        perm.view ? "1" : "0",
        perm["detail-view"] ? "1" : "0",
        perm["add-edit"] ? "1" : "0",
        perm.delete ? "1" : "0",
      ].join("");
    });

    console.log(compactPermissions);
    onSubmitHandler(compactPermissions);
  };

  if (!isOpen) return null;

  // Helper function to render permission checkboxes for a module
  const renderIModulePermissions = (module: Module) => {
    const permissions: Permission[] = [
      "view",
      "detail-view",
      "add-edit",
      "delete",
    ];

    return (
      <div key={module} className={styles.permissionModule}>
        <h3 className={styles.moduleTitle}>
          {module.charAt(0).toUpperCase() + module.slice(1)}
        </h3>
        <div className={styles.permissionCheckboxes}>
          {permissions.map((permission) => (
            <Checkbox
              key={`${module}.${permission}`}
              name={`permission.${module}.${permission}`}
              label={permission.replace("-", " ")}
              register={register}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={styles.dialogOverlay}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={styles.dialogBox}
      >
        <div className={styles.dialogHeader}>
          <h2>Edit User Permissions</h2>
          <button className={styles.closeBtn} onClick={() => onClose()}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.permissionsContainer}>
            {(
              ["dashboard", "student", "company", "job", "admin"] as Module[]
            ).map(renderIModulePermissions)}
          </div>

          <div className={styles.formActions}>
            <Button
              type="submit"
              buttonType="primary"
              title="Save Permissions"
            />
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PermissionManipulate;
