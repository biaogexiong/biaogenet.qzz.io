const API = "https://api.biaogenet.qzz.io";
const $ = id => document.getElementById(id);
async function api(path, opt = {}) {
    const r = await fetch(
        API + path,
        {
            ...opt,
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...(opt.headers || {})
            }
        }
    );
    const d = await r.json().catch(() => ({
        error: "伺服器回應錯誤"
    }));
    if (!r.ok)
        throw Error(d.error || "操作失敗");
    return d
}
function status(s, err = false) {
    if ($("status")) {
        $("status").textContent = s;
        $("status").style.color = err ? "#b42318" : "#17652a"
    }
}
function avatarHTML(a) {
    return a && a.startsWith("https://") ? '<img src="' + a.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '" alt="">' : (a || "🐻")
}
function personHTML(u) {
    return '<div class="person"><div class="avatar">' + avatarHTML(u.avatar) + '</div><div><strong>' + escapeHTML(u.nickname || "錶哥網使用者") + '</strong><div class="note">' + escapeHTML(u.id || "") + '</div></div></div>'
}
function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]))
}