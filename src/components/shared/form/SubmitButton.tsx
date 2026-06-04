import { ISubmitButton } from "@/types/form.type";

const SubmitButton: React.FC<ISubmitButton> = ({
  submitTitle = "Submit",
  submittedForm,
  buttonWidth = "w-full",
  isPending = false,
}) => {
  return (
    <div className={buttonWidth}>
      <input
        type="submit"
        form={submittedForm}
        value={isPending ? "Please wait…" : submitTitle}
        className={`mt-2 ${buttonWidth} btn-maroon rounded-xl py-3 px-6 text-sm font-semibold tracking-wide transition-all`}
        disabled={isPending}
        style={{ cursor: isPending ? "not-allowed" : "pointer" }}
      />
    </div>
  );
};

export default SubmitButton;
