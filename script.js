/* ═══════════════════════════════════════════
   ProBase Theme — script.js
   Phase 1: Static HTML/CSS
   ═══════════════════════════════════════════ */

// ============================================================================
// EARLY EXECUTION - Prevent flash of wrong theme
// ============================================================================

(function() {
  var saved = localStorage.getItem('theme');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

// ============================================================================
// FUNCTION DEFINITIONS
// ============================================================================

// ─── Theme Toggle ──────────────────────────────────────
function helpjuice_probase_toggle_theme() {
  var html = document.documentElement;
  var current = html.getAttribute('data-theme');
  var next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  helpjuice_probase_update_theme_icon(next);
}

function helpjuice_probase_update_theme_icon(theme) {
  var light = document.querySelector('.theme-icon-light');
  var dark = document.querySelector('.theme-icon-dark');
  if (!light || !dark) return;
  if (theme === 'dark') {
    light.style.display = 'none';
    dark.style.display = 'block';
  } else {
    light.style.display = 'block';
    dark.style.display = 'none';
  }
}

// ─── Search Modal ──────────────────────────────────────
function helpjuice_probase_open_search() {
  var modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.classList.add('open');
  setTimeout(function() {
    var input = modal.querySelector('.search-modal__input');
    if (input) input.focus();
  }, 100);
}

function helpjuice_probase_close_search() {
  var modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.classList.remove('open');
}

// ─── Mobile Nav ────────────────────────────────────────
function helpjuice_probase_toggle_mobile_nav() {
  var nav = document.getElementById('mobileNav');
  if (!nav) return;
  nav.classList.toggle('open');
}

// ─── Notification Banner ───────────────────────────────
function helpjuice_probase_close_banner() {
  var banner = document.getElementById('notifBanner');
  if (banner) banner.style.display = 'none';
}

// ─── Feedback ──────────────────────────────────────────
function helpjuice_probase_handle_feedback(btn, positive) {
  var buttons = btn.closest('.feedback-buttons');
  if (!buttons) return;

  var allBtns = buttons.querySelectorAll('.feedback-btn');
  for (var i = 0; i < allBtns.length; i++) {
    allBtns[i].classList.remove('feedback-btn--active');
  }
  btn.classList.add('feedback-btn--active');

  var form = document.getElementById('feedbackForm');
  if (!positive && form) {
    form.classList.add('visible');
  } else if (form) {
    form.classList.remove('visible');
    helpjuice_probase_show_toast('Thanks for your feedback!', 'success');
  }
}

// ─── Toast Notifications ───────────────────────────────
function helpjuice_probase_show_toast(message, type) {
  type = type || 'info';
  var container = document.getElementById('toastContainer');
  if (!container) return;

  var icons = { success: '✓', error: '✕', info: 'ℹ' };
  var toast = document.createElement('div');
  toast.className = 'toast toast--' + type;
  toast.innerHTML =
    '<span class="toast__icon">' + (icons[type] || 'ℹ') + '</span>' +
    '<span class="toast__message">' + message + '</span>' +
    '<span class="toast__close" onclick="this.parentElement.remove()">✕</span>';
  container.appendChild(toast);
  setTimeout(function() { toast.remove(); }, 4000);
}

// ─── Follow/Unfollow Toggle ────────────────────────────
function helpjuice_probase_toggle_follow(btn) {
  btn.classList.toggle('following');
  if (btn.classList.contains('following')) {
    btn.innerHTML = '✓ Following';
  } else {
    btn.innerHTML = '+ Follow';
  }
}

// ─── Copy Code Block ───────────────────────────────────
function helpjuice_probase_copy_code(btn) {
  var codeBlock = btn.closest('.code-block');
  if (!codeBlock) return;
  var pre = codeBlock.querySelector('pre');
  if (!pre) return;

  var text = pre.textContent;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function() {
      helpjuice_probase_show_toast('Copied!', 'success');
    });
  }
}

// ─── Active State Toggles ──────────────────────────────
function helpjuice_probase_init_sort_buttons() {
  var sortBtns = document.querySelectorAll('.sort-btn');
  for (var i = 0; i < sortBtns.length; i++) {
    sortBtns[i].addEventListener('click', function() {
      var siblings = this.closest('.category-controls__sort').querySelectorAll('.sort-btn');
      for (var j = 0; j < siblings.length; j++) {
        siblings[j].classList.remove('active');
      }
      this.classList.add('active');
    });
  }
}

function helpjuice_probase_init_subcategory_chips() {
  var chips = document.querySelectorAll('.subcategory-chip');
  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('click', function() {
      var siblings = this.closest('.subcategory-list').querySelectorAll('.subcategory-chip');
      for (var j = 0; j < siblings.length; j++) {
        siblings[j].classList.remove('active');
      }
      this.classList.add('active');
    });
  }
}

function helpjuice_probase_init_tabs() {
  var tabs = document.querySelectorAll('.tab');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function() {
      var siblings = this.closest('.tabs').querySelectorAll('.tab');
      for (var j = 0; j < siblings.length; j++) {
        siblings[j].classList.remove('active');
      }
      this.classList.add('active');
    });
  }
}

function helpjuice_probase_init_toc() {
  var items = document.querySelectorAll('.toc__item');
  for (var i = 0; i < items.length; i++) {
    items[i].addEventListener('click', function() {
      var allItems = document.querySelectorAll('.toc__item');
      for (var j = 0; j < allItems.length; j++) {
        allItems[j].classList.remove('active');
      }
      this.classList.add('active');
    });
  }
}

// ============================================================================
// FUNCTION CALLERS - DOM Ready
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize theme icon
  var currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  helpjuice_probase_update_theme_icon(currentTheme);

  // Keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      helpjuice_probase_open_search();
    }
    if (e.key === 'Escape') {
      helpjuice_probase_close_search();
    }
  });

  // Initialize interactive components
  helpjuice_probase_init_sort_buttons();
  helpjuice_probase_init_subcategory_chips();
  helpjuice_probase_init_tabs();
  helpjuice_probase_init_toc();
});
