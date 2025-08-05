import React, { useState } from "react";
import styles from "./Profile.module.css";
import PersonalDetails from "../../components/Student/PersonalDetails";
import AcademicDetails from "../../components/Student/AcademicDetails";
import CoCurriculum from "../../components/Student/CoCurriculum";
import SkillsActivities from "../../components/Student/SkillsActivities";
import Positions from "../../components/Student/Positions";
import Links from "../../components/Student/Links";

const steps = [
  { title: "Personal Details", component: PersonalDetails },
  { title: "Academic Details", component: AcademicDetails },
  { title: "Co-Curricular", component: CoCurriculum },
  { title: "Skills/ Activities", component: SkillsActivities },
  { title: "Positions/ Responsiblities", component: Positions },
  { title: "Links", component: Links },
];

const StudentProfile: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className={styles.container}>
      <div className={styles.stepper}>
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`${styles.step} ${
              index === currentStep ? styles.active : ""
            } ${index < currentStep ? styles.completed : ""}`}
          >
            <div className={styles.stepNumber}>{index + 1}</div>
            <div className={styles.stepTitle}>{step.title}</div>
          </div>
        ))}
      </div>

      <div className={styles.content}>
        <CurrentStepComponent
          onNext={handleNext}
          onPrev={currentStep > 0 ? handlePrev : undefined}
        />
      </div>
    </div>
  );
};

export default StudentProfile;
