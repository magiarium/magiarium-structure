import { MemberInfo } from '../../member';
import { ApiResultBase } from '../common';

// 全取得なのでリクエストパラメータなし

/** 全メンバー情報取得結果 */
export type GetAllMemberInfoResult = ApiResultBase<MemberInfo[]>;
