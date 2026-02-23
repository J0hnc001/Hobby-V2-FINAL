const toggleBtn = document.getElementById("modeToggle");
const body = document.body;
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark-mode');
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark-mode');

    if (isDark) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    body.classList.toggle("light");
});