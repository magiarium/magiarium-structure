import { DateTimeString } from '../../constans';

/**
 * DateTimeフォーマットテンプレート
 */
export const DATE_TIME_FORMAT = {
  ISO8601: "yyyy-MM-dd'T'HH:mm:ss+09:00",
  DATE: 'yyyy-MM-dd',
  DATE_SLASH: 'yyyy/MM/dd',
  DATE_JA: 'yyyy年MM月dd日',
  DATETIME: 'yyyy-MM-dd HH:mm:ss',
  DATETIME_SHORT: 'yyyy-MM-dd HH:mm',
  DATETIME_SLASH: 'yyyy/MM/dd HH:mm:ss',
  DATETIME_JA: 'yyyy年MM月dd日 HH時mm分ss秒',
  TIME: 'HH:mm:ss',
  TIME_SHORT: 'HH:mm',
  TIME_JA: 'HH時mm分ss秒',
} as const;

/**
 * DateTimeStringを任意のformatに変換する処理
 *
 * 対応トークン:
 * yyyy: 年（4桁）
 * MM:   月（2桁）
 * dd:   日（2桁）
 * HH:   時（2桁）
 * mm:   分（2桁）
 * ss:   秒（2桁）
 */
export const convertDateTimeString = ({
  dateTimeString,
  format,
}: {
  dateTimeString: DateTimeString;
  format: string;
}): string => {
  const values = {
    yyyy: dateTimeString.slice(0, 4),
    MM: dateTimeString.slice(4, 6),
    dd: dateTimeString.slice(6, 8),
    HH: dateTimeString.slice(8, 10),
    mm: dateTimeString.slice(10, 12),
    ss: dateTimeString.slice(12, 14),
  };

  return format.replace(
    /yyyy|MM|dd|HH|mm|ss/g,
    (token) => values[token as keyof typeof values]
  );
};
