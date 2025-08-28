// ANSI color codes
const colors: Record<string, string> = {
    reset: "\x1b[0m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
  };
  
  type Color = keyof typeof colors;
  
  // Helper print function
  function print(message: string, color: string): void {
    console.log(color + message + colors.reset);
  }
  
  // Logger interface
  interface Logger {
    success: (msg: string) => void;
    danger: (msg: string) => void;
    warning: (msg: string) => void;
    info: (msg: string) => void;
    debug: (msg: string) => void;
    custom: (msg: string, color?: Color) => void;
  }
  
  // Logger implementation
  export const log: Logger = {
    success: (msg) => print(msg, colors.green!),
    danger: (msg) => print(msg, colors.red!),
    warning: (msg) => print(msg, colors.yellow!),
    info: (msg) => print(msg, colors.blue!),
    debug: (msg) => print(msg, colors.cyan!),
    custom: (msg, color = "white") => {
      const chosenColor = colors[color] || colors.white;
      print(msg, chosenColor!);
    },
  };
  