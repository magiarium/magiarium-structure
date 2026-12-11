import { DateTimeString } from '../../constans';
/**
 * DateTimeフォーマットテンプレート
 */
export declare const DATE_TIME_FORMAT: {
    readonly ISO8601: "yyyy-MM-dd'T'HH:mm:ss+09:00";
    readonly DATE: "yyyy-MM-dd";
    readonly DATE_SLASH: "yyyy/MM/dd";
    readonly DATE_JA: "yyyy年MM月dd日";
    readonly DATETIME: "yyyy-MM-dd HH:mm:ss";
    readonly DATETIME_SHORT: "yyyy-MM-dd HH:mm";
    readonly DATETIME_SLASH: "yyyy/MM/dd HH:mm:ss";
    readonly DATETIME_JA: "yyyy年MM月dd日 HH時mm分ss秒";
    readonly TIME: "HH:mm:ss";
    readonly TIME_SHORT: "HH:mm";
    readonly TIME_JA: "HH時mm分ss秒";
};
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
export declare const convertDateTimeString: ({ dateTimeString, format, }: {
    dateTimeString: DateTimeString;
    format: string;
}) => string;
