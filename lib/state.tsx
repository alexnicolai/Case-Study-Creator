"use client";

import * as React from "react";

import {
  createEmptyProject,
  type CaseStudyImage,
  type CaseStudyProject,
  type GeneratedKey,
  type ProjectMeta,
  type SectionKey,
} from "@/lib/schema";
import { STEP_COUNT } from "@/lib/prompts";
import { synthesizeAll, synthesizeCaption, synthesizeSection } from "@/lib/synthesize";

export type Phase = "interview" | "preview";

export type WorkspaceState = {
  project: CaseStudyProject;
  step: number;
  phase: Phase;
};

type Action =
  | { type: "SET_META"; field: keyof ProjectMeta; value: string }
  | {
      type: "SET_ANSWER";
      section: SectionKey;
      promptId: string;
      prompt: string;
      answer: string;
    }
  | { type: "ADD_IMAGES"; images: CaseStudyImage[] }
  | { type: "UPDATE_IMAGE"; id: string; patch: Partial<CaseStudyImage> }
  | { type: "REMOVE_IMAGE"; id: string }
  | { type: "REORDER_IMAGE"; id: string; direction: "up" | "down" }
  | { type: "SET_STEP"; step: number }
  | { type: "SET_PHASE"; phase: Phase }
  | { type: "GENERATE" }
  | { type: "REGENERATE_SECTION"; key: GeneratedKey }
  | { type: "EDIT_GENERATED"; key: GeneratedKey | "summary"; value: string };

function setAnswer(
  project: CaseStudyProject,
  section: SectionKey,
  promptId: string,
  prompt: string,
  answer: string,
): CaseStudyProject {
  const existing = project.answers[section];
  const idx = existing.findIndex((item) => item.promptId === promptId);
  const next = [...existing];
  if (idx >= 0) {
    next[idx] = { ...next[idx], answer };
  } else {
    next.push({ promptId, prompt, answer });
  }
  return {
    ...project,
    answers: { ...project.answers, [section]: next },
  };
}

function reorderImage(
  images: CaseStudyImage[],
  id: string,
  direction: "up" | "down",
): CaseStudyImage[] {
  const target = images.find((img) => img.id === id);
  if (!target) return images;
  const siblings = images
    .filter((img) => img.section === target.section)
    .sort((a, b) => a.order - b.order);
  const pos = siblings.findIndex((img) => img.id === id);
  const swapWith = direction === "up" ? siblings[pos - 1] : siblings[pos + 1];
  if (!swapWith) return images;
  return images.map((img) => {
    if (img.id === target.id) return { ...img, order: swapWith.order };
    if (img.id === swapWith.id) return { ...img, order: target.order };
    return img;
  });
}

function reducer(state: WorkspaceState, action: Action): WorkspaceState {
  switch (action.type) {
    case "SET_META":
      return {
        ...state,
        project: {
          ...state.project,
          meta: { ...state.project.meta, [action.field]: action.value },
        },
      };
    case "SET_ANSWER":
      return {
        ...state,
        project: setAnswer(
          state.project,
          action.section,
          action.promptId,
          action.prompt,
          action.answer,
        ),
      };
    case "ADD_IMAGES":
      return {
        ...state,
        project: {
          ...state.project,
          images: [...state.project.images, ...action.images],
        },
      };
    case "UPDATE_IMAGE":
      return {
        ...state,
        project: {
          ...state.project,
          images: state.project.images.map((img) =>
            img.id === action.id ? { ...img, ...action.patch } : img,
          ),
        },
      };
    case "REMOVE_IMAGE":
      return {
        ...state,
        project: {
          ...state.project,
          images: state.project.images.filter((img) => img.id !== action.id),
        },
      };
    case "REORDER_IMAGE":
      return {
        ...state,
        project: {
          ...state.project,
          images: reorderImage(
            state.project.images,
            action.id,
            action.direction,
          ),
        },
      };
    case "SET_STEP":
      return {
        ...state,
        step: Math.max(0, Math.min(STEP_COUNT - 1, action.step)),
      };
    case "SET_PHASE":
      return { ...state, phase: action.phase };
    case "GENERATE": {
      const generated = synthesizeAll(state.project);
      const images = state.project.images.map((img) => ({
        ...img,
        generatedCaption: synthesizeCaption(img),
      }));
      return {
        ...state,
        phase: "preview",
        project: { ...state.project, generated, images },
      };
    }
    case "REGENERATE_SECTION": {
      const value = synthesizeSection(action.key, state.project);
      return {
        ...state,
        project: {
          ...state.project,
          generated: { ...state.project.generated, [action.key]: value },
        },
      };
    }
    case "EDIT_GENERATED":
      return {
        ...state,
        project: {
          ...state.project,
          generated: {
            ...state.project.generated,
            [action.key]: action.value,
          },
        },
      };
    default:
      return state;
  }
}

function initState(): WorkspaceState {
  return { project: createEmptyProject(), step: 0, phase: "interview" };
}

type WorkspaceContextValue = {
  state: WorkspaceState;
  dispatch: React.Dispatch<Action>;
};

const WorkspaceContext = React.createContext<WorkspaceContextValue | null>(
  null,
);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, undefined, initState);
  const value = React.useMemo(() => ({ state, dispatch }), [state]);
  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = React.useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return ctx;
}
