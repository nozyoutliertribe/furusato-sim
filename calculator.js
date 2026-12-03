document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("sim-form");
  if (!form) return;

  const presetKey = document.body.dataset.preset || "default";
  const preset = window.PAGE_PRESETS[presetKey] || window.PAGE_PRESETS.default;
  const fields = {
    income: document.getElementById("income"),
    family: document.getElementById("family"),
    ideco: document.getElementById("ideco"),
    housing: document.getElementById("housing"),
    medical: document.getElementById("medical")
  };

  fields.income.value = preset.income;
  fields.family.value = preset.family;
  fields.ideco.value = preset.ideco;
  fields.housing.value = preset.housing;
  fields.medical.value = preset.medical;

  fields.income.addEventListener("input", () => {
    if (Number(fields.income.value) < 100) fields.income.setCustomValidity("100万円以上で入力してください");
    else if (Number(fields.income.value) > 5000) fields.income.setCustomValidity("5,000万円以下で入力してください");
    else fields.income.setCustomValidity("");
  });

  function employmentDeduction(incomeMan) {
    if (incomeMan <= 162.5) return 55;
    if (incomeMan <= 180) return incomeMan * 0.4 - 10;
    if (incomeMan <= 360) return incomeMan * 0.3 + 8;
    if (incomeMan <= 660) return incomeMan * 0.2 + 44;
    if (incomeMan <= 850) return incomeMan * 0.1 + 110;
    return 195;
  }

  function incomeTaxRate(taxableMan) {
    if (taxableMan <= 195) return 0.05 * 1.021;
    if (taxableMan <= 330) return 0.10 * 1.021;
    if (taxableMan <= 695) return 0.20 * 1.021;
    if (taxableMan <= 900) return 0.23 * 1.021;
    if (taxableMan <= 1800) return 0.33 * 1.021;
    return 0.40 * 1.021;
  }

  function calculateLimit() {
    const income = Number(fields.income.value) || 0;
    const ideco = Number(fields.ideco.value) || 0;
    const housing = Number(fields.housing.value) || 0;
    const medical = Number(fields.medical.value) || 0;

    if (!Number.isFinite(income) || income < 100 || income > 5000) return;
    if ([ideco, housing, medical].some(value => !Number.isFinite(value) || value < 0)) return;

    const employmentIncome = Math.max(0, income - employmentDeduction(income));
    const socialInsurance = income * 0.15;

    let residentPersonalDeduction = 43;
    if (fields.family.value === "spouse") residentPersonalDeduction += 33;
    if (fields.family.value === "spouse_child1") residentPersonalDeduction += 66;
    if (fields.family.value === "spouse_child_univ") residentPersonalDeduction += 78;
    if (fields.family.value === "double_child1") residentPersonalDeduction += 33;

    const residentTaxable = Math.max(
      0,
      employmentIncome - socialInsurance - residentPersonalDeduction - ideco - medical
    );

    let residentIncomeTax = residentTaxable * 0.10;
    if (housing > 0) residentIncomeTax = Math.max(0, residentIncomeTax - housing);

    const incomeTaxable = Math.max(0, residentTaxable - 5);
    const rate = incomeTaxRate(incomeTaxable);
    const denominator = 0.90 - rate;

    let limit = 0;
    if (residentIncomeTax > 0 && denominator > 0) {
      limit = Math.floor((residentIncomeTax * 10000 * 0.20 / denominator + 2000) / 1000) * 1000;
    }

    const safeLimit = Math.floor(limit * 0.90 / 1000) * 1000;
    document.getElementById("limit-amount").textContent = limit.toLocaleString("ja-JP");
    document.getElementById("safe-amount").textContent = safeLimit.toLocaleString("ja-JP");

    let planTitle;
    let planText;
    if (limit < 30000) {
      planTitle = "おすすめの寄付プラン（〜3万円未満）";
      planText = "お米、日用品、ティッシュなどの生活必需品を選ぶと使い切りやすい金額帯です。";
    } else if (limit < 80000) {
      planTitle = "おすすめの寄付プラン（3万円〜8万円未満）";
      planText = "お肉・海鮮の定期便と日用品・フルーツの組み合わせが人気です。ワンストップ特例を使う場合は自治体数にも注意しましょう。";
    } else {
      planTitle = "おすすめの寄付プラン（8万円以上）";
      planText = "定期便や家電、地域クーポンなど、まとまった金額で選べる返礼品を比較できます。";
    }

    document.getElementById("gift-suggestion").innerHTML = `
      <h3>${planTitle}</h3>
      <p>${planText}</p>
      <a href="index.html#affiliate-links" class="aff-btn" rel="sponsored nofollow">ふるさと納税ポータルを比較する</a>`;
    document.getElementById("result-area").classList.remove("hidden");
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    calculateLimit();
  });

  calculateLimit();
});
