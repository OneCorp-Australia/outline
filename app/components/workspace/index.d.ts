import type { ReactElement, ReactNode } from "react";

export type WorkspaceArea = "dashboards" | "nurture" | "training" | "documents" | "tools" | "commissions" | "outline";
export type WorkspaceFrameProps = { area: WorkspaceArea; children: ReactNode; admin?: boolean };
export declare function rememberWorkspace(area: WorkspaceArea): boolean;
export declare function WorkspaceFrame(props: WorkspaceFrameProps): ReactElement;
