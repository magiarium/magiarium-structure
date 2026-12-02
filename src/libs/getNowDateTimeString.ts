import dayjs from 'dayjs';
import { DateTimeString } from '../constans';

/**
 * 現在時刻(所定フォーマットのString型)取得処理
 *
 * @returns 現在時刻文字列
 */
export const getNowDateTimeString = (): DateTimeString => {
  return dayjs().format('YYYYMMDDHHmmss') as DateTimeString;
};
