document.addEventListener('DOMContentLoaded', function() {
    
    // 1. 스킬 목록 동적 추가 (수정하여 사용하세요)
    const skills = [
        "HTML5", 
        "CSS3", 
        "JavaScript (ES6+)", 
        "React", 
        "Node.js", 
        "Git & GitHub", 
        "UI/UX Design"
    ];

    const skillList = document.getElementById('skill-list');
    
    skills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill;
        skillList.appendChild(li);
    });

    // 2. 부드러운 스크롤링 기능 (선택 사항)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});