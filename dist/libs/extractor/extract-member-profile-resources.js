export const extractMemberProfileResources = (memberProfile) => {
    const result = [];
    // アイコン
    if (memberProfile.icon.src) {
        result.push({
            fromField: 'icon.src',
            resourcePath: memberProfile.icon.src,
        });
    }
    // ヘッダー
    if (memberProfile.header.src) {
        result.push({
            fromField: 'header.src',
            resourcePath: memberProfile.header.src,
        });
    }
    // 外部サービスアイコン
    for (let i = 0; i < memberProfile.externalServices.length; i++) {
        if (memberProfile.externalServices[i].icon.src) {
            result.push({
                fromField: `externalServices.${i}.icon.src`,
                resourcePath: memberProfile.externalServices[i].icon.src,
            });
        }
    }
    return result;
};
