export type CreateEnrollmentRequestState = {
  status: "idle" | "success" | "error";
  message: string;
  requestId?: string;
  emailNote?: string;
};

export const initialCreateEnrollmentRequestState: CreateEnrollmentRequestState = {
  status: "idle",
  message: "",
};

