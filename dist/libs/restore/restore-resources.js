/**
 * 抽出済みリソースを元データに復元する
 *
 * @param originalData 元データ
 * @param resources 抽出済みリソース一覧
 * @returns リソース復元後データ
 */
export const restoreResources = (originalData, resources) => {
    // 元データを変更しないようにディープコピー
    const result = structuredClone(originalData);
    resources.forEach(({ fromField, resourcePath }) => {
        const fields = fromField.split('.');
        setNestedValue(result, fields, resourcePath);
    });
    return result;
};
/**
 * ネストしたオブジェクトの値を再帰的に設定する
 *
 * @param target 対象オブジェクト
 * @param fields フィールドパス
 * @param value 設定する値
 */
const setNestedValue = (target, fields, value) => {
    const [currentField, ...remainingFields] = fields;
    if (!currentField)
        return;
    const index = Number(currentField);
    const isArrayIndex = Array.isArray(target) &&
        Number.isInteger(index) &&
        index >= 0 &&
        String(index) === currentField;
    const key = isArrayIndex ? index : currentField;
    if (remainingFields.length === 0) {
        if (Array.isArray(target) && typeof key === 'number') {
            target[key] = value;
        }
        else if (!Array.isArray(target)) {
            target[key] = value;
        }
        return;
    }
    const nextTarget = Array.isArray(target)
        ? target[key]
        : target[key];
    if (!nextTarget || typeof nextTarget !== 'object') {
        return;
    }
    setNestedValue(nextTarget, remainingFields, value);
};
