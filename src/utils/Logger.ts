/**
 * Simple logger utility for displaying process steps
 */
export class Logger {
  private static readonly DIVIDER = "=".repeat(60);
  private static readonly SUB_DIVIDER = "-".repeat(60);

  public static section(title: string): void {
    console.log(`\n${this.DIVIDER}`);
    console.log(`  ${title.toUpperCase()}`);
    console.log(this.DIVIDER);
  }

  public static step(actor: string, action: string): void {
    console.log(`\n[${actor}] ${action}`);
    console.log(this.SUB_DIVIDER);
  }

  public static info(message: string, data?: unknown): void {
    console.log(`  ✔ ${message}`);
    if (data !== undefined) {
      console.log("   ", JSON.stringify(data, null, 2).replace(/\n/g, "\n    "));
    }
  }

  public static warn(message: string): void {
    console.log(`  ⚠ ${message}`);
  }

  public static success(message: string): void {
    console.log(`  ✅ ${message}`);
  }

  public static error(message: string): void {
    console.log(`  ❌ ${message}`);
  }

  public static listContents(label: string, items: unknown[]): void {
    console.log(`\n  📋 ${label} (${items.length} items):`);
    items.forEach((item, index) => {
      console.log(`    [${index}] ${JSON.stringify(item)}`);
    });
  }
}
