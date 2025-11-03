export const simplifyDate = (date: Date) => {
  return date.toDateString() + " " + date.toTimeString().substring(0, 5);
};

export const debug = (args: unknown[], debugFlag?: string): boolean => {
  let flag = debugFlag;
  try {
    if (flag === undefined || flag === null) {
      flag = Deno.env.get("DEBUG");
    }

    if (flag === "1") {
      console.log(...args);
      return true;
    }
  } catch {
    console.log(
      "use command 'DEBUG=1 deno test --allow-env' to enable debug logs",
    );
    return false;
  }

  return false;
};
