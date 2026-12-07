var e=`import {
  AdaptiveStepper,
  AdaptiveStepperDecrement,
  AdaptiveStepperIncrement,
  AdaptiveStepperValue,
} from "./beui-adaptive-stepper";

export default function Demo() {
  return (
    <div className="flex min-h-[320px] w-full items-center justify-center px-4">
      <AdaptiveStepper defaultValue={2} min={0} max={3} aria-label="Guests">
        <AdaptiveStepperDecrement />
        <AdaptiveStepperValue />
        <AdaptiveStepperIncrement />
      </AdaptiveStepper>
    </div>
  );
}
`;export{e as default};