import React, { useCallback, useState } from "react";

import styles from "./Skills.module.css";
import Button from "../../../components/Button";
import { objectToFormData } from "../../../globalValue";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import {
  useCreateStudentSkillMutation,
  useDeleteStudentSkillMutation,
  useGetStudentSkillByIdQuery,
  usePatchStudentSkillMutation,
} from "../../../store/services/studentSkill.api";
import {
  useCreateExtraCurricularMutation,
  useDeleteExtraCurricularMutation,
  useGetExtraCurricularByIdQuery,
  usePatchExtraCurricularMutation,
} from "../../../store/services/extraCurricular.api";
import { DataTable } from "../../DataTable";
import SkillManipulate from "./SkillManipulate";
import { toast } from "react-toastify";
import ExtraCurricularManipulate from "./curricularManipulate";
import DeleteDialog from "./DeleteDialog";

interface SkillsActivitiesProps {
  onNext?: () => void;
  onPrev?: () => void;
}

const SkillsActivities: React.FC<SkillsActivitiesProps> = ({
  onNext,
  onPrev,
}) => {
  const [skillPage, setSkillPage] = useState(1);
  const [curricularPage, setExtraCurricularPage] = useState(1);
  const [skillSearch, setSkillSearch] = useState("");
  const [curricularSearch, setExtraCurricularSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"ADD" | "EDIT" | "DELETE">("ADD");
  const [type, setType] = useState<"SKILL" | "CURRICULAR">("SKILL");

  const [createSkillDetail] = useCreateStudentSkillMutation();
  const [updateSkillDetail] = usePatchStudentSkillMutation();
  const [deleteSkillDetail] = useDeleteStudentSkillMutation();

  const [createExtraCurricularDetail] = useCreateExtraCurricularMutation();
  const [updateExtraCurricularDetail] = usePatchExtraCurricularMutation();
  const [deleteExtraCurricularDetail] = useDeleteExtraCurricularMutation();

  const user = useSelector((state: RootState) => state.auth.user) as IUser;

  const defaultSkillData = {
    id: undefined as number | undefined,
    type: "",
    name: "",
  };

  const [defaultSkillValues, setDefaultSkillValues] =
    useState(defaultSkillData);

  const defaultExtraCurricularsData = {
    id: undefined as number | undefined,
    description: "",
  };

  const [defaultExtraCurricularsValues, setDefaultExtraCurricularsValues] =
    useState(defaultExtraCurricularsData);

  const limit = 10;

  const {
    data: skillData,
    isLoading: skillLoading,
    refetch: skillRefetch,
  } = useGetStudentSkillByIdQuery({
    id: user.id,
    limit,
    offset: (skillPage - 1) * limit,
    skillSearch,
  });

  const {
    data: curricularData,
    isLoading: curricularLoading,
    refetch: curricularRefetch,
  } = useGetExtraCurricularByIdQuery({
    id: user.id,
    limit,
    offset: (curricularPage - 1) * limit,
    curricularSearch,
  });

  const fetchSkillFromServer = useCallback(
    async (params?: { page: number; search?: string }) => {
      const page = params?.page || 1;
      const search = params?.search || "";
      setSkillPage(page);
      setSkillSearch(search);
      return {
        data: skillData?.data || [],
        total: skillData?.total || 0,
      };
    },
    [skillData]
  );
  const fetchExtraCurricularFromServer = useCallback(
    async (params?: { page: number; search?: string }) => {
      const page = params?.page || 1;
      const search = params?.search || "";
      setExtraCurricularPage(page);
      setExtraCurricularSearch(search);
      return {
        data: curricularData?.data || [],
        total: curricularData?.total || 0,
      };
    },
    [curricularData]
  );

  const handleSkillSubmit = async (data: Partial<ISkill>) => {
    const fd = objectToFormData({ ...data, userId: user.id });

    try {
      let res: IResponse | undefined;

      if (mode === "ADD") {
        const result = await createSkillDetail(fd).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      } else {
        fd.delete("userId");
        fd.delete("createdOn");
        fd.delete("updatedOn");
        const result = await updateSkillDetail({
          updatedStudentSkill: fd,
          id: data.id,
        }).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      }

      toast.success(res?.message || "Operation successful");
      skillRefetch();
      setDefaultSkillValues(defaultSkillData);
      setIsOpen(false);
    } catch (error: unknown) {
      console.error("Error during company operation:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };
  const handleExtraCurricularSubmit = async (
    data: Partial<IExtraCurricular>
  ) => {
    console.log("data", data);
    const fd = objectToFormData({ ...data, userId: user.id });

    try {
      let res: IResponse | undefined;

      if (mode === "ADD") {
        const result = await createExtraCurricularDetail(fd).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      } else {
        fd.delete("userId");
        fd.delete("createdOn");
        fd.delete("updatedOn");
        const result = await updateExtraCurricularDetail({
          updatedExtraCurricular: fd,
          id: data.id,
        }).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      }

      toast.success(res?.message || "Operation successful");
      curricularRefetch();
      setDefaultExtraCurricularsValues(defaultExtraCurricularsData);
      setIsOpen(false);
    } catch (error: unknown) {
      console.error("Error during company operation:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };
  const handleDelete = async () => {
    const deleteFunction =
      type === "SKILL" ? deleteSkillDetail : deleteExtraCurricularDetail;
    deleteFunction(
      type === "SKILL"
        ? defaultSkillValues.id
        : defaultExtraCurricularsValues.id
    )
      .unwrap()
      .then((res) => {
        toast.success(res.message || "Data deleted successfully");
        setIsOpen(false);
        if (type === "SKILL") {
          skillRefetch();
          setDefaultSkillValues(defaultSkillData);
        } else {
          curricularRefetch();
          setDefaultExtraCurricularsValues(defaultExtraCurricularsData);
        }
      })
      .catch((error: unknown) => {
        console.error("Error deleting Data:", error);
        toast.error(
          error instanceof Error ? error.message : "Something went wrong"
        );
      });
  };

  return (
    <div className="container">
      <h2 className={styles.header2}>Skills / Activities</h2>
      <div className={styles.headAction}>
        <h4>Skill Records</h4>
        <Button
          type="button"
          onClick={() => {
            setType("SKILL");
            setMode("ADD");
            setDefaultSkillValues(defaultSkillData);
            setIsOpen(true);
          }}
          title="+ Add Skill"
        />
      </div>
      <DataTable
        fetchData={fetchSkillFromServer}
        columns={[
          { label: "ID", accessor: "id" },
          { label: "Name", accessor: "name" },
          { label: "Type", accessor: "type" },
        ]}
        loading={skillLoading}
        actions={[
          {
            label: "\u{1F441}",
            onClick: (row) => {
              setDefaultSkillValues(row as typeof defaultSkillData);
              setType("SKILL");
              setIsOpen(true);
            },
          },
          {
            label: "\u{270D}",
            onClick: (row) => {
              setDefaultSkillValues(row as typeof defaultSkillData);
              setType("SKILL");
              setMode("EDIT");
              setIsOpen(true);
            },
          },
          {
            label: "\u{1F5D1}",
            onClick: (row) => {
              setDefaultSkillValues(row as typeof defaultSkillData);
              setType("SKILL");
              setMode("DELETE");
              setIsOpen(true);
            },
          },
        ]}
      />

      <div className={styles.headAction}>
        <h3>Extra Curricular Details (if any)</h3>
        <Button
          type="button"
          onClick={() => {
            setType("CURRICULAR");
            setMode("ADD");
            setDefaultExtraCurricularsValues(defaultExtraCurricularsData);
            setIsOpen(true);
          }}
          title="+ Add Extra Curricular"
        />
      </div>
      <DataTable
        fetchData={fetchExtraCurricularFromServer}
        columns={[
          { label: "ID", accessor: "id" },
          { label: "Activity", accessor: "description" },
        ]}
        loading={curricularLoading}
        actions={[
          {
            label: "\u{1F441}",
            onClick: (row) => {
              setDefaultExtraCurricularsValues(
                row as typeof defaultExtraCurricularsData
              );
              setType("CURRICULAR");
              setIsOpen(true);
            },
          },
          {
            label: "\u{270D}",
            onClick: (row) => {
              setDefaultExtraCurricularsValues(
                row as typeof defaultExtraCurricularsData
              );
              setType("CURRICULAR");
              setMode("EDIT");
              setIsOpen(true);
            },
          },
          {
            label: "\u{1F5D1}",
            onClick: (row) => {
              setDefaultExtraCurricularsValues(
                row as typeof defaultExtraCurricularsData
              );
              setType("CURRICULAR");
              setMode("DELETE");
              setIsOpen(true);
            },
          },
        ]}
      />
      <div className={styles.buttonGroup}>
        {onPrev && (
          <Button
            type="button"
            buttonType="secondary"
            title="Back"
            onClick={onPrev}
          />
        )}
        {onNext && (
          <Button
            type="button"
            disabled={!skillData?.data.length}
            onClick={onNext}
            title="Next"
          />
        )}
      </div>
      <ExtraCurricularManipulate
        isOpen={isOpen && type === "CURRICULAR" && mode !== "DELETE"}
        onClose={() => {
          setIsOpen(false);
          setDefaultExtraCurricularsValues(defaultExtraCurricularsData);
        }}
        defaultValues={defaultExtraCurricularsValues}
        mode={mode}
        onSubmitHandler={(data: Partial<IExtraCurricular>) => {
          handleExtraCurricularSubmit(data);
        }}
      />

      <SkillManipulate
        isOpen={isOpen && type === "SKILL" && mode !== "DELETE"}
        onClose={() => {
          setIsOpen(false);
          setDefaultSkillValues(defaultSkillData);
        }}
        defaultValues={defaultSkillValues}
        mode={mode}
        onSubmitHandler={(data: Partial<ISkill>) => {
          handleSkillSubmit(data);
        }}
      />
      <DeleteDialog
        isOpen={isOpen && mode === "DELETE"}
        onClose={() => {
          setIsOpen(false);
          if (type === "SKILL") {
            setDefaultSkillValues(defaultSkillData);
          } else {
            setDefaultExtraCurricularsValues(defaultExtraCurricularsData);
          }
        }}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default SkillsActivities;
