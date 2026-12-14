const banners = [
    'repeating-linear-gradient(45deg, #e16b6b 0px, #e16b6b 20px, #d65a5a 20px, #d65a5a 40px)',
    'radial-gradient(circle, #f43f5e 20%, #e11d48 80%)',
    'repeating-linear-gradient(-45deg, #d884b6 0px, #d884b6 25px, #c972a6 25px, #c972a6 50px)',
    'repeating-linear-gradient(45deg, #5eb868 0px, #5eb868 20px, #4ea858 20px, #4ea858 40px)',
    'linear-gradient(135deg, #df76b4 0%, #c85a9b 100%)',
    'repeating-linear-gradient(90deg, #5cc46e 0px, #5cc46e 30px, #4eb560 30px, #4eb560 60px)'
];

const defaultSubjects = [
    {
        id: 1,
        title: 'Программирование',
        banner: banners[0],
        grades: [
            { id: 101, student: 'Иванов И.', value: 5 },
            { id: 102, student: 'Петров А.', value: 4 }
        ]
    },
    {
        id: 2,
        title: 'Базы данных',
        banner: banners[1],
        grades: [
            { id: 103, student: 'Сидоров К.', value: 5 }
        ]
    },
    {
        id: 3,
        title: 'Иностранный язык',
        banner: banners[2],
        grades: []
    },
    {
        id: 4,
        title: 'Математика',
        banner: banners[3],
        grades: [
            { id: 104, student: 'Смирнова Е.', value: 5 }
        ]
    },
    {
        id: 5,
        title: 'Русский язык',
        banner: banners[4],
        grades: []
    },
    {
        id: 6,
        title: 'Верстка контента',
        banner: banners[5],
        grades: [
            { id: 105, student: 'Кузнецов Д.', value: 4 }
        ]
    }
];

let subjects = JSON.parse(localStorage.getItem('diarySubjectsV2')) || defaultSubjects;

const grid = document.getElementById('subjectsGrid');
const newSubjectInput = document.getElementById('newSubjectInput');
const addSubjectBtn = document.getElementById('addSubjectBtn');
const resetBtn = document.getElementById('resetBtn');

function saveAndRender() {
    localStorage.setItem('diarySubjectsV2', JSON.stringify(subjects));
    grid.innerHTML = '';

    subjects.forEach(subj => {
        const avg = subj.grades.length > 0
            ? (subj.grades.reduce((sum, g) => sum + Number(g.value), 0) / subj.grades.length).toFixed(2)
            : 'Нет оценок';

        const gradesHtml = subj.grades.map(g => `
            <div class="grade-item">
                <span>${g.student}</span>
                <div>
                    <span class="grade-num g-${g.value}">${g.value}</span>
                    <button class="del-grade" onclick="removeGrade(${subj.id}, ${g.id})">✕</button>
                </div>
            </div>
        `).join('');

        const card = document.createElement('div');
        card.className = 'subject-card';
        card.innerHTML = `
            <div class="card-banner" style="background: ${subj.banner};">
                <button class="delete-subject" onclick="removeSubject(${subj.id})">Удалить</button>
            </div>
            <div class="card-body">
                <div class="subject-title">${subj.title}</div>
                
                <div class="avg-badge">
                    <span>Средний балл группы:</span>
                    <span>${avg}</span>
                </div>

                <div class="grades-list">
                    ${gradesHtml || '<div style="color:#9ca3af; font-size:13px; text-align:center; margin-top:20px;">Оценок пока нет</div>'}
                </div>

                <div class="add-grade-form">
                    <input type="text" id="stud-${subj.id}" placeholder="Фамилия">
                    <select id="val-${subj.id}">
                        <option value="5">5</option>
                        <option value="4">4</option>
                        <option value="3">3</option>
                        <option value="2">2</option>
                    </select>
                    <button onclick="addGrade(${subj.id})">+</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

addSubjectBtn.addEventListener('click', () => {
    const title = newSubjectInput.value.trim();
    if (!title) return;

    const randomBanner = banners[Math.floor(Math.random() * banners.length)];
    subjects.push({
        id: Date.now(),
        title: title,
        banner: randomBanner,
        grades: []
    });

    newSubjectInput.value = '';
    saveAndRender();
});

resetBtn.addEventListener('click', () => {
    localStorage.removeItem('diarySubjectsV2');
    subjects = JSON.parse(JSON.stringify(defaultSubjects));
    saveAndRender();
});

window.addGrade = function(subjId) {
    const studInput = document.getElementById(`stud-${subjId}`);
    const valSelect = document.getElementById(`val-${subjId}`);
    const student = studInput.value.trim();

    if (!student) {
        alert('Введите фамилию студента!');
        return;
    }

    const subj = subjects.find(s => s.id === subjId);
    if (subj) {
        subj.grades.push({
            id: Date.now(),
            student: student,
            value: Number(valSelect.value)
        });
        saveAndRender();
    }
};

window.removeGrade = function(subjId, gradeId) {
    const subj = subjects.find(s => s.id === subjId);
    if (subj) {
        subj.grades = subj.grades.filter(g => g.id !== gradeId);
        saveAndRender();
    }
};

window.removeSubject = function(subjId) {
    subjects = subjects.filter(s => s.id !== subjId);
    saveAndRender();
};

saveAndRender();
