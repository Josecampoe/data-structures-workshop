/**
 * Simple logger utility for displaying process steps
 */
export declare class Logger {
    private static readonly DIVIDER;
    private static readonly SUB_DIVIDER;
    static section(title: string): void;
    static step(actor: string, action: string): void;
    static info(message: string, data?: unknown): void;
    static warn(message: string): void;
    static success(message: string): void;
    static error(message: string): void;
    static listContents(label: string, items: unknown[]): void;
}
//# sourceMappingURL=Logger.d.ts.map