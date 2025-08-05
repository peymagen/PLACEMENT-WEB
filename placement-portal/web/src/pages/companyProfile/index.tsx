import React, { useState } from "react";
import styles from "./Profile.module.css";
import CompanyDetails from "../../components/Company/CompanyDetails";
import HrDetails from "../../components/Company/HrDetails";

const steps = [
  { title: "Company Details", component: CompanyDetails },
  { title: "HR Details", component: HrDetails },
];

const CompanyProfile: React.FC = () => {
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
      <div className={styles.leftPanel}>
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
      </div>

      <div className={styles.rightPanel}>
        <CurrentStepComponent
          onNext={handleNext}
          onPrev={currentStep > 0 ? handlePrev : undefined}
        />
      </div>
    </div>
  );
};

export default CompanyProfile;
