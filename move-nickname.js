void (async () => {
  const source = new URL(location.href).searchParams.get('from');
  const old = window.opener;
  if (!source || !/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/.test(source) || !old || window.top !== window) return;
  try {
    const res = await fetch(`/snowman/target.json?t=${Date.now()}`, { cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(3500) });
    if (!res.ok) return;
    const list = await res.json();
    if (list?.url !== source && !(Array.isArray(list?.urls) && list.urls.includes(source))) return;
  } catch { return; }
  const status = document.getElementById('status');
  const next = document.getElementById('continue');
  status.textContent = '이 브라우저의 기존 닉네임을 확인하고 있어요.';
  const keyName = 'snowman-town:key';
  const nickName = 'snowman-town:name';
  function save(key, name) {
    const previousKey = localStorage.getItem(keyName);
    const previousName = localStorage.getItem(nickName);
    if (previousKey !== null && previousKey !== key) return 'conflict';
    if (previousKey === key && previousName?.trim()) return 'saved';
    if (previousKey === null && previousName !== null && previousName !== name) return 'conflict';
    localStorage.setItem(nickName, name);
    try {
      localStorage.setItem(keyName, key);
    } catch (error) {
      if (previousName === null) localStorage.removeItem(nickName);
      else localStorage.setItem(nickName, previousName);
      throw error;
    }
    return 'saved';
  }
  function finish(result) {
    clearTimeout(timeout);
    window.removeEventListener('message', receive);
    status.textContent = result === 'saved' ? '이 브라우저에 닉네임을 옮겼어요.' : result === 'conflict'
      ? '새 주소에 다른 기록이 있어요. 두 기록 모두 그대로 뒀어요.'
      : '닉네임을 옮기지 못했어요. 기존 게임 주소에서 다시 시도해 주세요.';
    next.hidden = result !== 'saved';
    old.postMessage('snowman-move:' + result, source);
    window.opener = null;
  }
  async function receive(event) {
    const data = event.data;
    if (event.origin !== source || event.source !== old || data?.type !== 'snowman-move:identity') return;
    clearTimeout(timeout);
    window.removeEventListener('message', receive);
    if (typeof data.key !== 'string' || !/^(?:[0-7][0-9a-z]){18}$/.test(data.key) ||
        typeof data.name !== 'string' || !data.name.trim() || data.name.length > 8) return finish('failed');
    let result;
    try {
      result = navigator.locks ? await navigator.locks.request(keyName, () => save(data.key, data.name)) : save(data.key, data.name);
    } catch { result = 'failed'; }
    finish(result);
  }
  const timeout = setTimeout(() => finish('failed'), 12000);
  window.addEventListener('message', receive);
  old.postMessage('snowman-move:ready', source);
})();
