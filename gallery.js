(function () {
  var MONTHS = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
  /* ใส่ลิงก์อัลบั้มที่นี่ เช่น "2026-12": "https://..." */
  var ALBUMS = {
    "2025-01": "https://drive.google.com/drive/folders/11RCTzFW7mQlVdtI39P1yVb89GVDI95RQ",
    "2025-02": "https://drive.google.com/drive/folders/1cGPbOHKyI_m5p_Zze050Oo-gDGrxsOwQ",
    "2025-03": "https://drive.google.com/drive/folders/1yQFWLz4UVZZsmYFoqGJzCAdIT3UimhBc",
    "2025-04": "https://drive.google.com/drive/folders/1XoNoN-Y39CmwL123RCOVq0Zkz1gsuac6",
    "2025-05": "https://drive.google.com/drive/folders/12-iW-Hb0eksFkJ6cq7IEVLRznv5zHQAA",
    "2025-06": "https://drive.google.com/drive/folders/1GC0eSGtmMNtknxIbsN_Om5OKBpweNy0H",
    "2025-07": "https://drive.google.com/drive/folders/1K5IHnpDhXfFfcpw6uEeAI8lGtu7CRKRd",
    "2025-08": "https://drive.google.com/drive/folders/1Z2OumhCf7F9D7Qef1DizJX_ac4L69iEM",
    "2025-09": "https://drive.google.com/drive/folders/1ehai4pe4q8XBCq9ncdMtNmIoyT6bHQZi",
    "2025-10": "https://drive.google.com/drive/folders/1pDnlNzAl6zPznVWIexh4wfFgFH5dMsWy",
    "2025-11": "https://drive.google.com/drive/folders/1kLGNDZ1Y2AjronF-qvHeGjwDL7QpIVCr",
    "2025-12": "https://drive.google.com/drive/folders/1xwMzxo97tvmCa69dByR0QvygImet3myg",
    "2026-01": "https://drive.google.com/drive/folders/1Lq-2InWKeXjWocs7_zclmgUlZy75FUVs",
    "2026-02": "https://drive.google.com/drive/folders/1P0YgJd7GSERiOhmZE6swrZyK2ldp7Hc4",
    "2026-03": "https://drive.google.com/drive/folders/11-fA8VeyZHfdV9gnNonpSH47ZyaSW-yk",
    "2026-04": "https://drive.google.com/drive/folders/1ABUSs2kyxGIOmdJ0HCTmzjOLsUO1-nOH",
    "2026-05": "https://drive.google.com/drive/folders/1mFNyCeBy45d0o9xX4-WRIZpah20DNrlr",
    "2026-06": "https://drive.google.com/drive/folders/12LJwwL9aWGAkMTlM9cz1zqYLFs2GRA0V",
    "2026-07": "https://drive.google.com/drive/folders/1-rIjSpBMVfmIMUWOxV-MZpIgO5SqZ0gj",
    "2026-08": "https://drive.google.com/drive/folders/1PgV9klcuUQOCTfOC6t3vFGMOhFwlq9GS",
    "2026-09": "https://drive.google.com/drive/folders/1NYRS4W8D00OWNyc4VhfFj-foJ6JtaKaz",
    "2026-10": "https://drive.google.com/drive/folders/1_1Cisb1vjbYBL16yCxQ-23PEs3e6dNte",
    "2026-11": "https://drive.google.com/drive/folders/1RUz3QAD2Sps9N820jsIdtqt6r_sRoR7s",
    "2026-12": "https://drive.google.com/drive/folders/1ub-cb0bNQmwj9UyNTsDW6jyR0YgayLOL",
    "2027-01": "https://drive.google.com/drive/folders/1IxFQer81pPQ9x2YIrcMCAHJzXAg4oOGi",
    "2027-02": "https://drive.google.com/drive/folders/1e4T7EIEEHjCVF6h5nzh5wHd4GpUcYcXI",
    "2027-03": "https://drive.google.com/drive/folders/1H_5eroFrSc4INtU3H4mTCQSbUZugWbAZ",
    "2027-04": "https://drive.google.com/drive/folders/1fSmPUvKcnjFnHsRaOdQfMIn6zs-M6GS7",
    "2027-05": "https://drive.google.com/drive/folders/1OyoJQ1Nc8YW-d-aV4S5_YGkD7VR5dwnn",
    "2027-06": "https://drive.google.com/drive/folders/1A3Te8tSVKlHlFPSepi4NQauDTZTIPkfW",
    "2027-07": "https://drive.google.com/drive/folders/1LpIu2SueTkBbBrbPfOnz0npQyrFjI7hC",
    "2027-08": "https://drive.google.com/drive/folders/125m6GrHA0WoDxlmoqOh9BnejvlIUNGrx",
    "2027-09": "https://drive.google.com/drive/folders/1MFflB9FTWQH5wfWqWG9tgMTr_TRRDVAo",
    "2027-10": "https://drive.google.com/drive/folders/1cxEmx7jDEO5bFQUhFVZLPbT49x7Of3fF",
    "2027-11": "https://drive.google.com/drive/folders/1MCwJWffpzRRufqi4wDrm6CTXAzT6I6Qv",
    "2027-12": "https://drive.google.com/drive/folders/1Tw0uKLkOBwVzNMnEdrK3x_6K7O0r5QQD"
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.year-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.year-panel'));
  var albumPanel = document.getElementById('albumPanel');
  var albumTitle = document.getElementById('albumTitle');
  var albumDesc = document.getElementById('albumDesc');
  var albumLink = document.getElementById('albumLink');
  var albumClose = document.getElementById('albumClose');
  var activeMonth = null;

  function closeAlbum() {
    albumPanel.hidden = true;
    if (activeMonth) { activeMonth.setAttribute('aria-pressed', 'false'); activeMonth = null; }
  }

  function openAlbum(btn) {
    var y = btn.getAttribute('data-year');
    var m = btn.getAttribute('data-month');
    var key = y + '-' + m;
    activeMonth = btn;
    albumPanel.hidden = false;
    albumTitle.textContent = MONTHS[Number(m) - 1] + ' ' + y;
    if (ALBUMS[key]) {
      albumDesc.textContent = 'อัลบั้มภาพประจำเดือนนี้ พร้อมเปิดชมแล้ว';
      albumLink.href = ALBUMS[key];
      albumLink.hidden = false;
    } else {
      albumDesc.textContent = 'ยังไม่มีอัลบั้มที่เผยแพร่สำหรับเดือนนี้ — ติดต่อฝ่ายโสตทัศนูปกรณ์เพื่อขอลิงก์อัลบั้ม';
      albumLink.hidden = true;
      albumLink.removeAttribute('href');
    }
    Array.prototype.forEach.call(document.querySelectorAll('.month'), function (b) {
      if (b !== btn) b.setAttribute('aria-pressed', 'false');
    });
    btn.setAttribute('aria-pressed', 'true');
    albumPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var year = tab.getAttribute('data-year');
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', String(t === tab));
        t.tabIndex = t === tab ? 0 : -1;
      });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-year') !== year; });
      closeAlbum();
      if (history.replaceState) history.replaceState(null, '', '#' + year);
    });
    tab.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(tab), next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); next.focus(); next.click(); }
    });
  });

  [2025, 2026, 2027].forEach(function (year) {
    var grid = document.getElementById('months-' + year);
    MONTHS.forEach(function (name, i) {
      var m = String(i + 1).padStart(2, '0');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'month';
      b.setAttribute('data-year', year);
      b.setAttribute('data-month', m);
      b.setAttribute('aria-pressed', 'false');
      var number = document.createElement('span');
      number.className = 'm-no';
      number.textContent = m;
      var label = document.createElement('span');
      label.className = 'm-name';
      label.textContent = name;
      var arrow = document.createElement('span');
      arrow.className = 'm-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      b.append(number, label, arrow);
      if (ALBUMS[year + '-' + m]) b.className += ' has-album';
      b.addEventListener('click', function () {
        var url = ALBUMS[year + '-' + m];
        if (url) {
          window.open(url, '_blank', 'noopener');
        } else {
          openAlbum(b);
        }
      });
      grid.appendChild(b);
    });
  });

  albumClose.addEventListener('click', closeAlbum);

  var search = document.getElementById('monthSearch');
  var filterCount = document.getElementById('filterCount');
  function applyFilter() {
    var q = (search.value || '').trim().toLowerCase();
    var shown = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.month'), function (b) {
      var name = MONTHS[Number(b.dataset.month) - 1].toLowerCase();
      var ok = !q || name.indexOf(q) >= 0 || b.dataset.year.indexOf(q) >= 0;
      b.hidden = !ok;
      if (ok) shown++;
    });
    filterCount.textContent = q ? 'พบ ' + shown + ' เดือน' : '';
    var yearHit = tabs.filter(function (t) { return t.dataset.year === q; })[0];
    if (yearHit) yearHit.click();
  }
  if (search) {
    search.addEventListener('input', applyFilter);
    search.addEventListener('search', applyFilter);
  }

  var hash = (location.hash || '').replace('#', '');
  var initial = tabs.filter(function (t) { return t.getAttribute('data-year') === hash; })[0];
  if (initial) initial.click();
  else tabs[0].click();
})();
