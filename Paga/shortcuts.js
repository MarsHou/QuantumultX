let res = $response;

// 原始数据
let data = JSON.parse(res.body);

if (
  data &&
  typeof data === "object" &&
  !Array.isArray(data) &&
  data.profileProgress == null
) {
  data.profileProgress = { hasUserBVNProfile: true };
  res.body = JSON.stringify(data);
} else if (
  data &&
  data.profileProgress &&
  typeof data.profileProgress === "object" &&
  !Array.isArray(data.profileProgress)
) {
  data.profileProgress.hasUserBVNProfile = true;
  res.body = JSON.stringify(data);
}

// 发送修改后的响应
$done(res);
