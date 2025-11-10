import type { StepFormData } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMultiStepForm } from "@/hooks/use-multi-step-form";
import { useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import ProgressSteps from "./progress-steps";
import {
  PersonalInfoStep,
  ProfessionalInfoStep,
  BillingInfoStep,
} from "./ui/steps";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MultiStepForm = () => {
  // Custom Hook
  const {
    currentStep, // Which step i.e (0,1, 2, 3, 4)
    formData, // Accumulated data from all steps
    isFirstStep, // Boolean - which step 0? 1? 2? etc
    isLastStep, // Boolean - Check for final step
    isSubmitted, // Boolean - has form been submitted?
    steps, // Array of step metadata (for progress indicator)
    goToNextStep, // Function to advanve
    goToPreviousStep, //function to go bavk
    updateFormData, // Function to save step data
    submitForm, // Function for final submission
    resetForm, // Function to start over
    getCurrentStepSchema, // Function returning current Zod schema
  } = useMultiStepForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset,
  } = useForm<StepFormData>({
    resolver: zodResolver(getCurrentStepSchema()),
    mode: "onChange",
    defaultValues: formData,
  });

  useEffect(() => {
    reset(formData);
  }, [currentStep, formData, reset]); // Dependency array to reset form

  // Submit data
  const onNext = async (data: StepFormData) => {
    // Manual validation check
    const isValid = await trigger();
    if (!isValid) return; // Stop if validation fails

    console.log(data, formData);

    const updatedData = { ...formData, ...data }; // Take previous form data & add new data
    updateFormData(updatedData);

    // Merge current step data with all previous data
    if (isLastStep) {
      try {
        submitForm(updatedData);
      } catch (error) {
        console.error("Submission failed:", error);
      }
    } else {
      goToNextStep();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <ProgressSteps currentStep={currentStep} steps={steps} />
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 0 && (
            <PersonalInfoStep register={register} errors={errors} />
          )}
          {currentStep === 1 && (
            <ProfessionalInfoStep
              register={register}
              errors={errors}
              setValue={setValue} // Needed for Select component
            />
          )}
          {currentStep === 2 && (
            <BillingInfoStep register={register} errors={errors} />
          )}

          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={goToPreviousStep}
              disabled={isFirstStep}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button type="button" onClick={handleSubmit(onNext)}>
              {isLastStep ? "submit" : "Next"}
              {!isLastStep && <ChevronRight className="w-4 h-4 mr-1" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MultiStepForm;
