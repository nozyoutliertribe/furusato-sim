document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  if (header) {
    header.innerHTML = `
      <header>
        <div class="header-inner">
          <a class="site-logo" href="index.html">ふるさと納税 控除上限シミュレーター</a>
          <nav aria-label="主要ナビゲーション">
            <a href="index.html">総合計算</a>
            <a href="solo.html">独身向け</a>
            <a href="family-child.html">子育て世帯</a>
            <a href="table-nenshu.html">年収早見表</a>
            <a href="guide-logic.html">計算の仕組み</a>
          </nav>
        </div>
      </header>`;
  }

  if (footer) {
    footer.innerHTML = `
      <footer>
        <div>
          <a href="about.html">運営者情報・免責事項</a>
          <a href="privacy.html">プライバシーポリシー</a>
          <a href="faq.html">よくある質問</a>
          <a href="contact.html">お問い合わせ</a>
        </div>
        <p>&copy; 2026 ふるさと納税 控除上限シミュレーター</p>
      </footer>`;
  }
});
