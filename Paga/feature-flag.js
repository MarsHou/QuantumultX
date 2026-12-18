let body = $response.body;

try {
    const response = JSON.parse(body);
    const features = response.data && response.data.features;
    if (Array.isArray(features)) {
        for (const feature of features) {
            if (feature && typeof feature === "object") {
                feature.enabled = true;
            }
        }
        body = JSON.stringify(response);
    }
} catch {
    // 无法解析时保留原响应。
}

$done({ body });
