// 서버(Cloudflare Worker) 주소. 서버를 올린 뒤 이 한 줄만 실제 주소로 바꿉니다.
// 비밀번호나 고객 정보는 이 공개 파일에 절대 넣지 않습니다.
window.INTAKE_API = "https://seosuhakdong-intake.gisoo0316.workers.dev";

window.intakeCall = async function (path, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = "Bearer " + token;
  const res = await fetch(window.INTAKE_API + path, {
    method: body ? "POST" : "GET",
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) { const e = new Error(data.error || "잠시 후 다시 시도해 주세요."); e.status = res.status; e.data = data; throw e; }
  return data;
};
