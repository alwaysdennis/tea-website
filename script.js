// 移动端导航切换
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// 联系表单提交（示例：仅阻止默认并提示）
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('感谢您的留言！我们会尽快与您联系。');
    form.reset();
  });
}

// 小屏下导航链接点击后收起
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768 && navLinks) {
      navLinks.classList.remove('open');
    }
  });
});
