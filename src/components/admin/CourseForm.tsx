"use client";

import { useActionState } from "react";
import { StringListEditor } from "@/components/admin/StringListEditor";
import {
  initialAdminFormState,
  type AdminFormState,
} from "@/lib/admin/form-state";

type CourseFormValues = {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  overview: string;
  categoryId: string;
  image: string;
  previewVideoUrl: string;
  level: string;
  platform: string;
  durationLabel: string;
  learningOutcomes: string[];
  industryApplications: string[];
  requirements: string[];
  targetAudience: string[];
  published: boolean;
};

export function CourseForm({
  action,
  categories,
  defaults,
  submitLabel,
  courseId,
}: {
  action: (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  categories: { id: string; name: string }[];
  defaults: CourseFormValues;
  submitLabel: string;
  courseId?: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialAdminFormState);

  return (
    <form action={formAction} className="admin-form">
      {courseId ? <input type="hidden" name="courseId" value={courseId} /> : null}
      {state.error ? (
        <p className="admin-alert" role="alert">
          {state.error}
        </p>
      ) : null}
      <label>
        Title
        <input name="title" defaultValue={defaults.title} required />
        {state.fieldErrors?.title ? <span>{state.fieldErrors.title}</span> : null}
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={defaults.slug} required />
        {state.fieldErrors?.slug ? <span>{state.fieldErrors.slug}</span> : null}
      </label>
      <label>
        Category
        <select name="categoryId" defaultValue={defaults.categoryId} required>
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Image path or URL
        <input name="image" defaultValue={defaults.image} required />
      </label>
      <label>
        Short description
        <textarea name="shortDescription" rows={3} defaultValue={defaults.shortDescription} required />
      </label>
      <label>
        Description
        <textarea name="description" rows={6} defaultValue={defaults.description} required />
      </label>
      <label>
        Overview
        <textarea name="overview" rows={6} defaultValue={defaults.overview} required />
      </label>
      <label>
        Platform
        <input name="platform" defaultValue={defaults.platform} placeholder="Energy, Buildings, or Farms" />
      </label>
      <label>
        Level
        <input name="level" defaultValue={defaults.level} placeholder="Foundations, Intermediate, or Advanced" />
      </label>
      <label>
        Duration label
        <input name="durationLabel" defaultValue={defaults.durationLabel} placeholder="Leave blank until a cohort length is confirmed" />
      </label>
      <p className="admin-field-hint">
        Do not enter a duration, price, or certification claim unless it has been confirmed for this course.
      </p>
      <label>
        Preview video URL (optional)
        <input
          name="previewVideoUrl"
          defaultValue={defaults.previewVideoUrl}
          placeholder="https://res.cloudinary.com/.../video/upload/.../preview.mp4"
        />
      </label>
      <p className="admin-field-hint">
        Paste a Cloudinary video link to show a course preview under the public
        overview. Leave blank if this course has no preview video.
      </p>
      <StringListEditor
        name="learningOutcomes"
        label="Learning outcomes"
        initial={defaults.learningOutcomes}
      />
      <StringListEditor
        name="industryApplications"
        label="Technologies and topics"
        initial={defaults.industryApplications}
      />
      <StringListEditor
        name="requirements"
        label="Requirements"
        initial={defaults.requirements}
      />
      <StringListEditor
        name="targetAudience"
        label="Target audience"
        initial={defaults.targetAudience}
      />
      <label className="admin-check">
        <input type="checkbox" name="published" defaultChecked={defaults.published} />
        Published
      </label>
      <button type="submit" className="admin-btn" disabled={pending}>
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
