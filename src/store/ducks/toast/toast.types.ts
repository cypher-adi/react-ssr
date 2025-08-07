export type Toast = {
    type?: "success" | "error" | "info" | "warning";
    message: string;
    timeout?: number;
    id?: number;
}