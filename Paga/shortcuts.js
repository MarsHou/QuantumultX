let res = $response;

// 原始数据
let data = JSON.parse(res.body);

// 检查并修改数据
data.profileProgress.hasUserBVNProfile = true;
// 将修改后的数据设置为响应体
res.body = JSON.stringify(data);

// 发送修改后的响应
$done(res);