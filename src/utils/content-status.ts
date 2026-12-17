const activeStatusPattern = /(进行中|持续|编写中|更新中|训练中)/;

export const getReadingMinutes = (body = '') => Math.max(1, Math.ceil(body.replace(/\s+/g, '').length / 450));

type DatedEntry = { data: { date: Date; updated?: Date } };

export const contentDate = ({ data }: DatedEntry) => data.updated ?? data.date;
export const latestFirst = (a: DatedEntry, b: DatedEntry) =>
  contentDate(b).getTime() - contentDate(a).getTime() || b.data.date.getTime() - a.data.date.getTime();

export const getActiveContentStatus = (status?: string) => {
  const label = status?.trim();
  return label && activeStatusPattern.test(label) ? label : null;
};
