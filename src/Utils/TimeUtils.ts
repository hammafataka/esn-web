export const disabledDateFrom16YearsAgo = (current) => {
  // Get today's date
  const today = new Date();
  // Calculate the date 16 years ago from today
  const sixteenYearsAgo = new Date(today.getFullYear() - 16, today.getMonth(), today.getDate());

  // Disable dates that are after sixteenYearsAgo
  return current && current.valueOf() > sixteenYearsAgo.valueOf();
};

export function parsePrettyTime(toParse) {
  const date = new Date(toParse);
  return timeFormatter.format(date);
}

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long",
});
