// SPDX-License-Identifier: Apache-2.0
// No background submission. Only text explicitly written here goes into the optional issue.
(() => {
  let draft = '';
  window.openSuggestion = () => {
    if (document.querySelector('dialog[open]')) return;
    const box = document.createElement('dialog');
    box.setAttribute('aria-labelledby', 'suggest-title');
    box.innerHTML = `
      <div class="inside">
        <div class="between sheethead">
          <h2 id="suggest-title">给产品提建议</h2>
          <button type="button" aria-label="关闭"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </div>
        <p>你在哪一页遇到了什么问题？或者，有什么希望保留的地方？</p>
        <select aria-label="建议涉及的页面" style="font:inherit;color:var(--ink);background:white;padding:9px 12px;min-height:44px;border:1px solid var(--rim);border-radius:10px;max-width:100%">
          <option>整体体验</option><option>第一次打开</option><option>今日电台</option><option>发现</option><option>成长</option><option>我的</option><option>播放与续听</option>
        </select>
        <textarea aria-label="建议内容" maxlength="400" rows="4" placeholder="写下你的体验和建议…" style="display:block;resize:vertical;width:100%;margin:12px 0;background:white;color:var(--ink);font:inherit;padding:12px;border:1px solid var(--rim);border-radius:10px"></textarea>
        <p class="small">复制后可以发到群里。也可以登录 GitHub 公开提交，请勿填写儿童或家庭的个人信息。</p>
        <div class="between" style="gap:12px;flex-wrap:wrap;margin-top:16px">
          <button class="primary" type="button">复制建议</button>
          <a target="_blank" rel="noopener noreferrer" style="color:var(--indigo);text-underline-offset:4px;line-height:44px">去 GitHub 提交</a>
        </div>
        <p role="status" class="small"></p>
      </div>`;
    const field = box.querySelector('textarea');
    const topic = box.querySelector('select');
    const status = box.querySelector('[role=status]');
    const link = box.querySelector('a');
    const copy = box.querySelector('.primary');
    field.value = draft;
    const title = () => `见世界 · ${topic.value}体验建议`;
    function update() {
      status.textContent = '';
      copy.disabled = !field.value.trim();
      const params = new URLSearchParams({title: title(), body: field.value.trim()});
      link.href = 'https://github.com/Shark7755/jian-shijie/issues/new?' + params;
    }
    topic.onchange = field.oninput = update;
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(`【${title()}】\n${field.value.trim()}`);
        status.textContent = '已复制，可以粘贴到群里。';
      } catch {
        field.focus();
        field.select();
        status.textContent = '浏览器没有允许自动复制，请手动复制选中的文字。';
      }
    };
    box.querySelector('button').onclick = () => box.close();
    box.onclose = () => { draft = field.value; box.remove(); };
    document.body.append(box);
    update();
    box.showModal();
  };
})();
