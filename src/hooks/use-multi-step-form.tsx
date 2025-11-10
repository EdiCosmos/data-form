import {
  billingInfoSchema,
  personalInfoSchema,
  professionalInfoSchema,
  type Step,
  type StepFormData,
} from "@/lib/types";
import { User, Briefcase, CreditCard } from "lucide-react";
import { useState } from "react";

const stepSchemas = [
  personalInfoSchema,
  professionalInfoSchema,
  billingInfoSchema,
];

export const steps: Step[] = [
  { id: "persoanl", name: "Personal Info", icon: User },
  { id: "professional", name: "Professional Info", icon: Briefcase },
  { id: "billing", name: "Billing Info", icon: CreditCard },
];

export function useMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<StepFormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  //   Returns the schema for the current step
  const getCurrentStepSchema = () => stepSchemas[currentStep];

  //    Go to next step
  const goToNextStep = () => {
    if (!isLastStep) setCurrentStep((prev) => prev + 1);
  };

  // Go to previous step
  const goToPreviousStep = () => {
    if (!isFirstStep) setCurrentStep((prev) => prev - 1);
  };

  //   Merge and update form data
  const updateFormData = (newData: Partial<StepFormData>) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  //   Handle final submission
  const submitForm = (data: StepFormData) => {
    console.log(" Final submitted data:", data);
    setIsSubmitted(true);
  };

  //   Reset the form
  const resetForm = () => {
    setFormData({});
    setCurrentStep(0);
    setIsSubmitted(false);
  };

  return {
    currentStep,
    formData,
    isFirstStep,
    isLastStep,
    isSubmitted,
    steps,

    goToNextStep,
    goToPreviousStep,
    updateFormData,
    submitForm,
    resetForm,
    getCurrentStepSchema,
  };
}
