// StudentResume.tsx
import React, { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import {
  activityTypes,
  Branch,
  capitalizeFirstLetter,
  skillTypes,
  type BranchKey,
} from "../../globalValue";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { useGetStudentDetailByIdQuery } from "../../store/services/studentdetail.api";
import { useGetParentByIdQuery } from "../../store/services/parent.api";
import { useGetAddressByIdQuery } from "../../store/services/address.api";
import { useParams } from "react-router-dom";
import { useGetAcademicDetailByIdQuery } from "../../store/services/academicdetail.api";
import { useGetStudyGapByIdQuery } from "../../store/services/studyGaps.api";
import { useGetStudentSkillByIdQuery } from "../../store/services/studentSkill.api";
import { useGetExtraCurricularByIdQuery } from "../../store/services/extraCurricular.api";
import { useGetCocurricularByIdQuery } from "../../store/services/cocurricular.api";
import { useGetResponsibilitiesByIdQuery } from "../../store/services/responsibilities.api";
import { useGetStudentLinkByIdQuery } from "../../store/services/studentLink.api";
import _styles from "./studentDetail.module.css";
const styles = _styles as { [key: string]: string };

const StudentDetail: React.FC = () => {
  const resumeRef = useRef<HTMLDivElement>(null);

  const [personalDetails, setPersonalDetails] = useState<IStudentDetail>();
  const [parentDetails, setParentDetails] = useState<IParent[]>();
  const [addressDetails, setAddressDetails] = useState<IAddress[]>();
  const [academicRecords, setAcademicRecords] = useState<IAcademic[]>();
  const [gapDetails, setGapDetails] = useState<IGap[]>();
  const [skills, setSkills] = useState<ISkill[]>();
  const [extraCurriculars, setExtraCurriculars] =
    useState<IExtraCurricular[]>();
  const [coCurricularActivities, setCoCurricularActivities] =
    useState<ICoCurricular[]>();
  const [responsibilty, setResponsibilty] = useState<IPositions[]>();
  const [importantLinks, setImportantLinks] = useState<ILinks[]>();

  const user = useSelector((state: RootState) => state.auth.user) as IUser;
  const { id } = useParams();

  const userId = id ?? user.id;

  const { data: detailData, isLoading: detailLoading } =
    useGetStudentDetailByIdQuery(userId);
  const { data: parentData, isLoading: parentLoading } =
    useGetParentByIdQuery(userId);
  const { data: addressData, isLoading: addressLoading } =
    useGetAddressByIdQuery(userId);
  const { data: academicData, isLoading: academicLoading } =
    useGetAcademicDetailByIdQuery({
      id: userId,
      limit: 100,
    });
  const { data: gapData, isLoading: gapLoading } = useGetStudyGapByIdQuery({
    id: userId,
    limit: 100,
  });
  const { data: curricularData, isLoading: curricularLoading } =
    useGetCocurricularByIdQuery({
      id: userId,
      limit: 100,
    });

  const { data: skillData, isLoading: skillLoading } =
    useGetStudentSkillByIdQuery({
      id: userId,
      limit: 100,
    });

  const { data: extraCurricularData, isLoading: extraCurricularLoading } =
    useGetExtraCurricularByIdQuery({
      id: userId,
      limit: 100,
    });

  const { data: positionData, isLoading: positionLoading } =
    useGetResponsibilitiesByIdQuery({
      id: userId,
      limit: 100,
    });
  const { data: linkData, isLoading: linkLoading } = useGetStudentLinkByIdQuery(
    {
      id: userId,
      limit: 100,
    }
  );

  useEffect(() => {
    if (!linkLoading) setImportantLinks(linkData?.data);
  }, [linkData, linkLoading]);

  useEffect(() => {
    if (!positionLoading) setResponsibilty(positionData?.data);
  }, [positionData, positionLoading]);

  useEffect(() => {
    if (!detailLoading) setPersonalDetails(detailData?.data);
  }, [detailData, detailLoading]);

  useEffect(() => {
    if (!parentLoading) setParentDetails(parentData?.data);
  }, [parentData, parentLoading]);

  useEffect(() => {
    if (!addressLoading) setAddressDetails(addressData?.data);
  }, [addressData, addressLoading]);

  useEffect(() => {
    if (!academicLoading) setAcademicRecords(academicData?.data);
  }, [academicData, academicLoading]);

  useEffect(() => {
    if (!gapLoading) setGapDetails(gapData?.data);
  }, [gapData, gapLoading]);

  useEffect(() => {
    if (!skillLoading) setSkills(skillData?.data);
  }, [skillData, skillLoading]);

  useEffect(() => {
    console.log(curricularData);
    if (!curricularLoading) setCoCurricularActivities(curricularData?.data);
  }, [curricularData, curricularLoading]);

  useEffect(() => {
    if (!extraCurricularLoading) setExtraCurriculars(extraCurricularData?.data);
  }, [extraCurricularData, extraCurricularLoading, setExtraCurriculars]);

  const handlePrint = () => {
    if (!resumeRef.current) return;

    const resumeClone = resumeRef.current.cloneNode(true) as HTMLDivElement;

    // Remove elements with no-print class inside the clone
    const noPrintElements = resumeClone.querySelectorAll(".no-print");
    noPrintElements.forEach((el) => el.remove());

    // Get all styles from the document
    const stylesString = Array.from(document.styleSheets)
      .filter(
        (sheet) => !sheet.href || sheet.href.startsWith(window.location.origin)
      )
      .map((sheet) => {
        try {
          return Array.from(sheet.cssRules)
            .map((rule) => rule.cssText)
            .join("\n");
        } catch {
          return "";
        }
      })
      .join("\n");

    // Get the CSS module class name for resume container
    const resumeContainerClass = styles.resumeContainer;

    // Open new print window
    const printWindow = window.open("", "_blank", "width=800,height=600");
    if (!printWindow) return;

    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${personalDetails?.name}'s Resume</title>
        <style>
          ${stylesString}

          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            color: #333;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .${resumeContainerClass} {
            max-width: 800px;
            margin: 0 auto;
            padding: 0;
          }

          @page {
            size: auto;
            margin: 10mm;
          }

          @media print {
            body {
              padding: 0;
              background: white;
            }
            .no-print {
              display: none !important;
            }
            .section {
              page-break-inside: avoid;
              break-inside: avoid;
            }
          }
        </style>
      </head>
      <body>
        <div class="${resumeContainerClass}">
          ${resumeClone.innerHTML}
        </div>
        <script>
          setTimeout(function() {
            window.print();
            setTimeout(function() {
              window.close();
            }, 100);
          }, 200);
        </script>
      </body>
    </html>
  `);

    printWindow.document.close();
  };

  const skillList = (type: string) => {
    const data = skills ? skills?.filter((skill) => skill.type === type) : [];
    if (data?.length > 0) {
      return (
        <div className={styles.verticalSpace}>
          <b>{type}:</b>
          <div className={styles.pilsBox}>
            {data.map((d) => (
              <span>{d.name}</span>
            ))}
          </div>
        </div>
      );
    } else {
      return <div></div>;
    }
  };

  const activityList = (type: string) => {
    const data = coCurricularActivities?.filter(
      (activity) => activity.type === type
    );
    if (data && data.length > 0)
      return (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>{type}</div>
          {data.map((activity) => (
            <div className={styles.block}>
              <div className={styles.row}>
                <div className={styles.column}>
                  <b>{activity.title}</b>
                  <span>{activity.role}</span>
                </div>
                <p>{activity.startDate + " - " + activity.endDate}</p>
              </div>
              <div className={styles.pilsBox}>
                <b>Key Skills:</b>
                {activity.skill.split(",").map((d) => (
                  <span>{d}</span>
                ))}
              </div>
              <p>{activity.description}</p>
            </div>
          ))}
        </div>
      );
    else return <div></div>;
  };

  useEffect(() => console.log(responsibilty), [responsibilty]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Student Resume</h1>
        <Button onClick={handlePrint} title="Print Resume" />
      </div>

      <div ref={resumeRef} className={styles.resumeContainer}>
        {/* Personal Details */}
        {!detailLoading && personalDetails && (
          <div className={styles.section}>
            <div className={styles.personalInfo}>
              {personalDetails?.image && (
                <img
                  src={
                    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
                  }
                  alt="Profile"
                  className={styles.profilePic}
                />
              )}
              <div className={styles.infoBlock}>
                <h1>{personalDetails.name}</h1>
                <div className={styles.infoItem}>
                  <p>
                    {personalDetails.degree +
                      " - " +
                      Branch[personalDetails?.branch as BranchKey]}
                  </p>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Roll Number:</span>{" "}
                  {personalDetails.rollNo}
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Email:</span>{" "}
                  {personalDetails.email}
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Phone:</span>{" "}
                  {personalDetails.phone}
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Date of Birth:</span>{" "}
                  {personalDetails.dob}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Career Objective */}
        {!detailLoading && personalDetails && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Career Objective</div>
            <p>{personalDetails.objective}</p>
          </div>
        )}

        {/* Parents Details */}
        {!parentLoading && parentDetails && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Parents Details</div>
            <div className={styles.infoGrid}>
              {parentDetails?.map((data) => (
                <div key={data.id}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>
                      {capitalizeFirstLetter(data.relation)}'s Name:
                    </span>{" "}
                    {data.name}
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>
                      {capitalizeFirstLetter(data.relation)}'s Occupation:
                    </span>{" "}
                    {data.occupation}
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>
                      {capitalizeFirstLetter(data.relation)}'s Phone:
                    </span>{" "}
                    {data.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Address Details */}
        {!addressLoading && addressDetails && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Address</div>
            <div className={styles.infoGrid}>
              {addressDetails.map((data) => (
                <div>
                  <b>{capitalizeFirstLetter(data.type)}: </b>
                  <div className={styles.infoItem}>{data.line1}</div>
                  <div className={styles.infoItem}>
                    {data.city}, {data.state}
                  </div>
                  <div className={styles.infoItem}>
                    {data.country}, {data.pincode}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Academic Details */}
        {!academicLoading && academicRecords && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Academic Records</div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Institute</th>
                  <th>Board</th>
                  <th>Specialization</th>
                  <th>Join Year</th>
                  <th>Pass Year</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {academicRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{record.class}</td>
                    <td>{record.institute}</td>
                    <td>{record.board}</td>
                    <td>{record.specialization}</td>
                    <td>{record.yoj}</td>
                    <td>{record.yop}</td>
                    <td>{record.percentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Gap Details */}
        {!gapLoading && gapDetails && gapDetails.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Gap Details</div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>After Qualification</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {gapDetails.map((gap) => (
                  <tr key={gap.id}>
                    <td>{gap.afterQualification}</td>
                    <td>{gap.startYear}</td>
                    <td>{gap.endYear}</td>
                    <td>{gap.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Skills */}
        {!skillLoading && skills && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>KEY EXPERTISE / SKILLS</div>
            {skillTypes.map((data) => {
              return skillList(data);
            })}
          </div>
        )}

        {/* Co-Curricular Activities */}
        {!curricularLoading &&
          coCurricularActivities &&
          activityTypes.map((d) => activityList(d))}

        {/* Extra Curricular */}
        {!positionLoading && responsibilty && responsibilty.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>
              Positions / Responsiblities
            </div>
            {responsibilty.map((activity) => (
              <div className={styles.block}>
                <div className={styles.row}>
                  <div className={styles.column}>
                    <b>{activity.name}</b>
                    <span>{activity.position}</span>
                  </div>
                  <p>{activity.startDate + " - " + activity.endDate}</p>
                </div>
                <div className={styles.pilsBox}>
                  <b>Key Skills:</b>
                  {activity.skill.split(",").map((d) => (
                    <span>{d}</span>
                  ))}
                </div>
                <p>{activity.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Extra Curricular */}
        {!extraCurricularLoading &&
          extraCurriculars &&
          extraCurriculars.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                Extra Curricular Activities
              </div>
              {extraCurriculars.map((activity) => (
                <div key={activity.id} className={styles.activityItem}>
                  <p>{activity.description}</p>
                </div>
              ))}
            </div>
          )}

        {/* Important Links */}
        {!linkLoading && importantLinks && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Important Links</div>
            <ul className={styles.linksList}>
              {importantLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.title} - {link.url}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDetail;
