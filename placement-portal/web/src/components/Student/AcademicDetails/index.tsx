import React, { useCallback, useState } from "react";

import styles from "./AcademicDetails.module.css";
import Button from "../../../components/Button";
import { objectToFormData } from "../../../globalValue";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import {
  useCreateAcademicDetailMutation,
  useDeleteAcademicDetailMutation,
  useGetAcademicDetailByIdQuery,
  usePatchAcademicDetailMutation,
} from "../../../store/services/academicdetail.api";
import {
  useCreateStudyGapMutation,
  useDeleteStudyGapMutation,
  useGetStudyGapByIdQuery,
  usePatchStudyGapMutation,
} from "../../../store/services/studyGaps.api";
import { DataTable } from "../../DataTable";
import AcademicManipulate from "./AcademicManipulate";
import { toast } from "react-toastify";
import GapManipulate from "./GapManipulate";
import DeleteDialog from "./DeleteDialog";

interface AcademicDetailsProps {
  onNext?: () => void;
  onPrev?: () => void;
}

const AcademicDetails: React.FC<AcademicDetailsProps> = ({
  onNext,
  onPrev,
}) => {
  const [academicPage, setAcademicPage] = useState(1);
  const [gapPage, setGapPage] = useState(1);
  const [academicSearch, setAcademicSearch] = useState("");
  const [gapSearch, setGapSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"ADD" | "EDIT" | "DELETE">("ADD");
  const [type, setType] = useState<"ACADEMIC" | "GAPS">("ACADEMIC");

  const [createAcademicDetail] = useCreateAcademicDetailMutation();
  const [updateAcademicDetail] = usePatchAcademicDetailMutation();
  const [deleteAcademicDetail] = useDeleteAcademicDetailMutation();

  const [createGapDetail] = useCreateStudyGapMutation();
  const [updateGapDetail] = usePatchStudyGapMutation();
  const [deleteGapDetail] = useDeleteStudyGapMutation();

  const user = useSelector((state: RootState) => state.auth.user) as IUser;

  const defaultAcademicData = {
    id: undefined as number | undefined,
    class: "",
    specialization: "",
    institute: "",
    board: "",
    yoj: 0,
    yop: 0,
    percentage: 0,
    certificate: null as unknown as File,
  };

  const [defaultAcademicValues, setDefaultAcademicValues] =
    useState(defaultAcademicData);

  const defaultGapsData = {
    id: undefined as number | undefined,
    afterQualification: "",
    startYear: 0,
    endYear: 0,
    reason: "",
  };

  const [defaultGapsValues, setDefaultGapsValues] = useState(defaultGapsData);

  const limit = 10;

  const {
    data: academicData,
    isLoading: academicLoading,
    refetch: academicRefetch,
  } = useGetAcademicDetailByIdQuery({
    id: user.id,
    limit,
    offset: (academicPage - 1) * limit,
    academicSearch,
  });
  const {
    data: gapData,
    isLoading: gapLoading,
    refetch: gapRefetch,
  } = useGetStudyGapByIdQuery({
    id: user.id,
    limit,
    offset: (gapPage - 1) * limit,
    gapSearch,
  });

  const fetchAcademicFromServer = useCallback(
    async (params?: { page: number; search?: string }) => {
      const page = params?.page || 1;
      const search = params?.search || "";

      setAcademicPage(page);
      setAcademicSearch(search);
      return {
        data: academicData?.data || [],
        total: academicData?.total || 0,
      };
    },
    [academicData]
  );
  const fetchGapFromServer = useCallback(
    async (params?: { page: number; search?: string }) => {
      const page = params?.page || 1;
      const search = params?.search || "";

      setGapPage(page);
      setGapSearch(search);

      return {
        data: gapData?.data || [],
        total: gapData?.total || 0,
      };
    },
    [gapData]
  );

  const handleAcademicSubmit = async (data: Partial<IAcademic>) => {
    const fd = objectToFormData({ ...data, userId: user.id });

    try {
      let res: IResponse | undefined;

      if (mode === "ADD") {
        const result = await createAcademicDetail(fd).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      } else {
        fd.delete("userId");
        fd.delete("createdOn");
        fd.delete("updatedOn");
        const result = await updateAcademicDetail({
          updatedAcademicDetail: fd,
          id: data.id,
        }).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      }

      toast.success(res?.message || "Operation successful");
      academicRefetch();
      setDefaultAcademicValues(defaultAcademicData);
      setIsOpen(false);
    } catch (error: unknown) {
      console.error("Error during company operation:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };
  const handleGapSubmit = async (data: Partial<IGap>) => {
    const fd = objectToFormData({ ...data, userId: user.id });

    try {
      let res: IResponse | undefined;

      if (mode === "ADD") {
        const result = await createGapDetail(fd).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      } else {
        fd.delete("userId");
        fd.delete("createdOn");
        fd.delete("updatedOn");
        const result = await updateGapDetail({
          updatedStudyGap: fd,
          id: data.id,
        }).unwrap();
        res = result && "message" in result ? (result as IResponse) : undefined;
      }

      toast.success(res?.message || "Operation successful");
      gapRefetch();
      setDefaultGapsValues(defaultGapsData);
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
      type === "ACADEMIC" ? deleteAcademicDetail : deleteGapDetail;
    deleteFunction(
      type === "ACADEMIC" ? defaultAcademicValues.id : defaultGapsValues.id
    )
      .unwrap()
      .then((res) => {
        toast.success(res.message || "Data deleted successfully");
        setIsOpen(false);
        if (type === "ACADEMIC") {
          academicRefetch();
          setDefaultAcademicValues(defaultAcademicData);
        } else {
          gapRefetch();
          setDefaultGapsValues(defaultGapsData);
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
      <h2 className={styles.header2}>Academic Details</h2>
      <div className={styles.headAction}>
        <h4>Academic Records</h4>
        <Button
          type="button"
          onClick={() => {
            setType("ACADEMIC");
            setMode("ADD");
            setDefaultAcademicValues(defaultAcademicData);
            setIsOpen(true);
          }}
          title="+ Add Academic Record"
        />
      </div>
      <DataTable
        fetchData={fetchAcademicFromServer}
        columns={[
          { label: "ID", accessor: "id" },
          { label: "Class", accessor: "class" },
          { label: "Institute", accessor: "institute" },
          { label: "Board", accessor: "board" },
          { label: "Specialization", accessor: "specialization" },
          { label: "Join", accessor: "yoj" },
          { label: "Pass", accessor: "yop" },
          { label: "Percentage", accessor: "percentage" },
        ]}
        loading={academicLoading}
        actions={[
          {
            label: "\u{1F441}",
            onClick: (row) => {
              setDefaultAcademicValues(row as typeof defaultAcademicData);
              setType("ACADEMIC");
              setIsOpen(true);
            },
          },
          {
            label: "\u{270D}",
            onClick: (row) => {
              setDefaultAcademicValues(row as typeof defaultAcademicData);
              setType("ACADEMIC");
              setMode("EDIT");
              setIsOpen(true);
            },
          },
          {
            label: "\u{1F5D1}",
            onClick: (row) => {
              setDefaultAcademicValues(row as typeof defaultAcademicData);
              setType("ACADEMIC");
              setMode("DELETE");
              setIsOpen(true);
            },
          },
        ]}
      />

      <div className={styles.headAction}>
        <h3>Gap Details (if any)</h3>
        <Button
          type="button"
          onClick={() => {
            setType("GAPS");
            setMode("ADD");
            setDefaultGapsValues(defaultGapsData);
            setIsOpen(true);
          }}
          title="+ Add Gap"
        />
      </div>
      <DataTable
        fetchData={fetchGapFromServer}
        columns={[
          { label: "ID", accessor: "id" },
          { label: "After Qualification", accessor: "afterQualification" },
          { label: "Start", accessor: "startYear" },
          { label: "End", accessor: "endYear" },
          { label: "Reason", accessor: "reason" },
        ]}
        loading={gapLoading}
        actions={[
          {
            label: "\u{1F441}",
            onClick: (row) => {
              setDefaultGapsValues(row as typeof defaultGapsData);
              setType("GAPS");
              setIsOpen(true);
            },
          },
          {
            label: "\u{270D}",
            onClick: (row) => {
              setDefaultGapsValues(row as typeof defaultGapsData);
              setType("GAPS");
              setMode("EDIT");
              setIsOpen(true);
            },
          },
          {
            label: "\u{1F5D1}",
            onClick: (row) => {
              setDefaultGapsValues(row as typeof defaultGapsData);
              setType("GAPS");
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
            disabled={!academicData?.data.length || !gapData?.data.length}
            onClick={onNext}
            title="Next"
          />
        )}
      </div>
      <GapManipulate
        isOpen={isOpen && type === "GAPS"}
        onClose={() => {
          setIsOpen(false);
          setDefaultGapsValues(defaultGapsData);
        }}
        defaultValues={defaultGapsValues}
        mode={mode}
        onSubmitHandler={(data) => {
          handleGapSubmit(data as Partial<IGap>);
        }}
      />

      <AcademicManipulate
        isOpen={isOpen && type === "ACADEMIC"}
        onClose={() => {
          setIsOpen(false);
          setDefaultAcademicValues(defaultAcademicData);
        }}
        defaultValues={defaultAcademicValues}
        mode={mode}
        onSubmitHandler={(data: Partial<IAcademic>) => {
          handleAcademicSubmit(data);
        }}
      />
      <DeleteDialog
        isOpen={isOpen && mode === "DELETE"}
        onClose={() => {
          setIsOpen(false);
          if (type === "ACADEMIC") {
            setDefaultAcademicValues(defaultAcademicData);
          } else {
            setDefaultGapsValues(defaultGapsData);
          }
        }}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default AcademicDetails;
