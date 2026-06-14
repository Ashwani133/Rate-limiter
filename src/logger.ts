const colors = {
    reset: "\x1b[0m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    red: "\x1b[31m",
    cyan: "\x1b[36m",
    magenta: "\x1b[35m",
  };
  
  export function logEvent(
    type: "NEW" | "ALLOW" | "BLOCK" | "RESET" | "CLEANUP",
    details: string
  ) {
    const timestamp = new Date().toLocaleTimeString();
  
    const colorMap = {
      NEW: colors.green,
      ALLOW: colors.cyan,
      BLOCK: colors.red,
      RESET: colors.yellow,
      CLEANUP: colors.magenta,
    };
  
    console.log(
      `${colorMap[type]}[${timestamp}] [${type.padEnd(7)}]${colors.reset} ${details}`
    );
  }