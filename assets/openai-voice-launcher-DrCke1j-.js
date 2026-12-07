var e=`// From OpenAI realtime-voice-component (https://github.com/openai/realtime-voice-component), Apache-2.0. Copyright (c) 2026 OpenAI.
// Adapted for Chloe's component shelf: the launcher pill of VoiceControlWidget as a presentational component (no controller, session or drag logic).
// Licensed under the Apache License 2.0 (http://www.apache.org/licenses/LICENSE-2.0). This file was modified from the original.

import type { CSSProperties, PointerEventHandler } from "react";

import { cx } from "./cx";
import { injectVoiceLauncherStyles } from "./styles";

injectVoiceLauncherStyles();

export type LauncherVisualState = "busy" | "connecting" | "error" | "idle" | "listening" | "live";

const VISUALLY_HIDDEN_STYLE: CSSProperties = {
  border: 0,
  clip: "rect(0, 0, 0, 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
};

export function getWidgetStatus(
  state: {
    activity: string;
    connected: boolean;
    status: string;
  },
  disconnectedLabel: string,
) {
  if (state.status === "connecting") {
    return "Connecting";
  }

  if (state.status === "error" || state.activity === "error") {
    return "Error";
  }

  if (!state.connected) {
    return disconnectedLabel;
  }

  if (
    state.status === "processing" ||
    state.activity === "processing" ||
    state.activity === "executing"
  ) {
    return "Working";
  }

  if (state.status === "listening" || state.activity === "listening") {
    return "Listening";
  }

  return "Ready";
}

export function getLauncherVisualState(state: {
  activity: string;
  connected: boolean;
  status: string;
}): LauncherVisualState {
  if (state.status === "connecting" || state.activity === "connecting") {
    return "connecting";
  }

  if (state.status === "error" || state.activity === "error") {
    return "error";
  }

  if (
    state.status === "processing" ||
    state.activity === "processing" ||
    state.activity === "executing"
  ) {
    return "busy";
  }

  if (state.status === "listening" || state.activity === "listening") {
    return "listening";
  }

  return state.connected ? "live" : "idle";
}

function renderLauncherIndicatorIcon(visualState: LauncherVisualState, unstyled: boolean) {
  switch (visualState) {
    case "busy":
      return (
        <svg
          aria-hidden="true"
          className={cx(!unstyled && "vc-launcher-busy-icon")}
          viewBox="0 0 16 16"
        >
          <path
            className={cx(
              !unstyled && "vc-launcher-busy-line",
              !unstyled && "vc-launcher-busy-line--1",
            )}
            d="M2.25 5.5h11.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            className={cx(
              !unstyled && "vc-launcher-busy-line",
              !unstyled && "vc-launcher-busy-line--2",
            )}
            d="M4 8h8"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            className={cx(
              !unstyled && "vc-launcher-busy-line",
              !unstyled && "vc-launcher-busy-line--3",
            )}
            d="M5.75 10.5h4.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "connecting":
      return (
        <svg
          aria-hidden="true"
          className={cx(!unstyled && "vc-launcher-connecting-icon")}
          viewBox="0 0 16 16"
        >
          <circle
            className={cx(
              !unstyled && "vc-launcher-connecting-dot",
              !unstyled && "vc-launcher-connecting-dot--1",
            )}
            cx="3"
            cy="8"
            fill="currentColor"
            r="1.25"
          />
          <circle
            className={cx(
              !unstyled && "vc-launcher-connecting-dot",
              !unstyled && "vc-launcher-connecting-dot--2",
            )}
            cx="8"
            cy="8"
            fill="currentColor"
            r="1.25"
          />
          <circle
            className={cx(
              !unstyled && "vc-launcher-connecting-dot",
              !unstyled && "vc-launcher-connecting-dot--3",
            )}
            cx="13"
            cy="8"
            fill="currentColor"
            r="1.25"
          />
        </svg>
      );
    case "error":
      return (
        <svg aria-hidden="true" viewBox="0 0 16 16">
          <circle cx="8" cy="11.75" fill="currentColor" r="1" />
          <path
            d="M8 3.25v5.75"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "listening":
      return (
        <svg aria-hidden="true" viewBox="0 0 16 16">
          <rect
            fill="none"
            height="6.5"
            rx="2.75"
            stroke="currentColor"
            strokeWidth="1.5"
            width="5.5"
            x="5.25"
            y="2.25"
          />
          <path
            d="M3.75 7.75a4.25 4.25 0 0 0 8.5 0M8 12v1.75M5.5 13.75h5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "live":
      return (
        <svg aria-hidden="true" viewBox="0 0 16 16">
          <circle cx="8" cy="8" fill="currentColor" r="3.25" />
          <circle
            cx="8"
            cy="8"
            fill="none"
            r="5.25"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 16 16">
          <path
            d="M5 3.5l6.25 4.5L5 12.5z"
            fill="currentColor"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="0.6"
          />
        </svg>
      );
  }
}

function renderLauncherHandleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 24">
      <circle cx="4" cy="3.75" fill="currentColor" r="1.1" />
      <circle cx="8" cy="3.75" fill="currentColor" r="1.1" />
      <circle cx="4" cy="9.25" fill="currentColor" r="1.1" />
      <circle cx="8" cy="9.25" fill="currentColor" r="1.1" />
      <circle cx="4" cy="14.75" fill="currentColor" r="1.1" />
      <circle cx="8" cy="14.75" fill="currentColor" r="1.1" />
      <circle cx="4" cy="20.25" fill="currentColor" r="1.1" />
      <circle cx="8" cy="20.25" fill="currentColor" r="1.1" />
    </svg>
  );
}

const STATUS_TEXT: Record<LauncherVisualState, string> = {
  busy: "Working",
  connecting: "Connecting",
  error: "Error",
  idle: "Disconnected",
  listening: "Listening",
  live: "Ready",
};

export type VoiceLauncherProps = {
  /** Visual state of the pill: idle, connecting, live, listening, busy or error. */
  state: LauncherVisualState;
  /** Called when the main (left) button is pressed. */
  onAction?: () => void;
  /** Name of the voice feature, used in the accessible labels. Default "Voice". */
  label?: string;
  /** Screen-reader status text; defaults to a word for the current state. */
  statusText?: string;
  /** Show the drag-handle half of the pill. Default true. */
  showHandle?: boolean;
  /** Pointer-down on the handle, for wiring up your own drag behaviour. */
  onHandlePointerDown?: PointerEventHandler<HTMLButtonElement>;
  className?: string;
  id?: string;
};

/** The voice-control launcher pill: a state-tinted button with an animated indicator icon
 *  and an optional drag handle. Purely presentational; drive \`state\` from your session. */
export function VoiceLauncher({
  state,
  onAction,
  label = "Voice",
  statusText,
  showHandle = true,
  onHandlePointerDown,
  className,
  id = "voice-launcher",
}: VoiceLauncherProps) {
  const statusId = \`\${id}-status\`;
  const actionLabel =
    state === "connecting"
      ? \`\${label} is connecting\`
      : state === "error"
        ? \`Retry \${label}\`
        : state === "idle"
          ? \`Start \${label}\`
          : \`Disconnect \${label}\`;

  return (
    <div
      className={cx("vc-launcher", className)}
      data-vc-part="launcher"
      data-vc-has-handle={String(showHandle)}
      data-vc-launcher-state={state}
    >
      <button
        className="vc-launcher-action"
        data-vc-part="launcher-action"
        aria-describedby={statusId}
        aria-label={actionLabel}
        onClick={() => {
          if (state !== "connecting") onAction?.();
        }}
        type="button"
      >
        <span className="vc-launcher-core" data-vc-part="launcher-core" aria-hidden="true">
          <span
            className={cx("vc-launcher-indicator", \`vc-launcher-indicator--\${state}\`)}
            data-vc-part="launcher-indicator"
          >
            {renderLauncherIndicatorIcon(state, false)}
          </span>
        </span>
        <span
          id={statusId}
          className="vc-sr-only vc-launcher-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          style={VISUALLY_HIDDEN_STYLE}
        >
          {statusText ?? STATUS_TEXT[state]}
        </span>
        <span className="vc-sr-only vc-launcher-label" style={VISUALLY_HIDDEN_STYLE}>
          {label}
        </span>
      </button>

      {showHandle ? (
        <>
          <span className="vc-launcher-separator" aria-hidden="true" />
          <button
            className="vc-launcher-handle"
            data-vc-part="launcher-handle"
            aria-label="Drag widget"
            onDoubleClick={(event) => event.preventDefault()}
            onPointerDown={onHandlePointerDown}
            type="button"
          >
            <span className="vc-launcher-drag-glyph" aria-hidden="true">
              {renderLauncherHandleIcon()}
            </span>
          </button>
        </>
      ) : null}
    </div>
  );
}
`;export{e as default};