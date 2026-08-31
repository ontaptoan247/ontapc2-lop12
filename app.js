let state = {
    answers: {},
    timeRemaining: 90 * 60,
    submitted: false,
    name: '',
    cls: '',
    sbd: '' // Thay date bằng sbd
};

let timer = null;

function initApp() {
    loadState();
    renderQuestions();
    renderNav();
    updateTimerUI();

    if (!state.submitted) {
        startTimer();
    } else {
        showResults();
    }
}

function renderQuestions() {
    const container = document.getElementById('questionsContainer');
    let html = '';

    [1, 2, 3].forEach(partNum => {
        const partQ = questionsData.filter(q => q.part === partNum);
        if (partQ.length === 0) return;

        const titleText = partNum === 1 ? 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn' :
                         (partNum === 2 ? 'PHẦN II. Câu trắc nghiệm đúng sai' : 'PHẦN III. Câu trắc nghiệm trả lời ngắn');
        
        html += `<div class="section-title">${titleText}</div>`;

        partQ.forEach((q, idx) => {
            html += `<div class="question-block" id="q_${q.id}">
                        <p><strong>Câu ${idx + 1}:</strong> ${q.text}</p>`;
            
            if (q.img) {
                html += `<img src="${q.img}" class="q-img" alt="Hình minh họa câu ${idx + 1}" onerror="this.outerHTML='<div class=\\'explanation\\'>[Hình ảnh câu ${idx + 1} — cần giáo viên kiểm tra/bổ sung: ${q.img}]</div>'">`;
            }

            if (q.type === 'mcq') {
                html += `<div class="options-grid">`;
                q.options.forEach((opt, oIdx) => {
    		const isChecked = state.answers[q.id] === oIdx ? 'checked' : '';
    		const isSelected = state.answers[q.id] === oIdx ? 'selected' : '';
    		const formattedOpt = opt.replace(/^([A-D]\.)/, '<strong>$1</strong>');
   		 html += `<label class="option-label ${isSelected}" onclick="selectOption('${q.id}', ${oIdx}, this)">
                <input type="radio" name="opt_${q.id}" value="${oIdx}" ${isChecked} ${state.submitted ? 'disabled' : ''}>
                <span>${formattedOpt}</span>
             </label>`;
	});
                html += `</div>`;
            } else if (q.type === 'tf') {
                html += `<div class="tf-grid">`;
                q.stmts.forEach((stmt, sIdx) => {
    			const ans = state.answers[q.id] ? state.answers[q.id][sIdx] : undefined;
   			 const formattedStmt = stmt.replace(/^([a-d]\))/, '<strong>$1</strong>');
    			html += `<div class="tf-row">
             		   <div>${formattedStmt}</div>
           		     <div class="tf-options">
              	      <label><input type="radio" name="tf_${q.id}_${sIdx}" value="true" ${ans === true ? 'checked' : ''} onchange="selectTF('${q.id}', ${sIdx}, true)" ${state.submitted ? 'disabled' : ''}> Đúng</label>
             	       <label><input type="radio" name="tf_${q.id}_${sIdx}" value="false" ${ans === false ? 'checked' : ''} onchange="selectTF('${q.id}', ${sIdx}, false)" ${state.submitted ? 'disabled' : ''}> Sai</label>
           	     </div>
          	   </div>`;
		});
                html += `</div>`;
            } else if (q.type === 'sa') {
                const val = state.answers[q.id] !== undefined ? state.answers[q.id] : '';
                html += `<div style="margin-top:10px;">
                            <strong>Đáp số:</strong> 
                            <input type="text" class="short-answer-input" value="${val}" oninput="inputSA('${q.id}', this.value)" ${state.submitted ? 'disabled' : ''} placeholder="Nhập kết quả...">
                         </div>`;
            }

            html += `<div id="res_${q.id}" class="explanation hidden"></div></div>`;
        });
    });

    container.innerHTML = html;
    triggerMathJax();
}

function renderNav() {
    const grid = document.getElementById('navGrid');
    let html = '';

    [1, 2, 3].forEach(partNum => {
        const partQ = questionsData.filter(q => q.part === partNum);
        if (partQ.length === 0) return;

        const partLabel = partNum === 1 ? 'Phần I (12 câu)' : 
                         (partNum === 2 ? 'Phần II (4 câu)' : 'Phần III (6 câu)');

        // Tiêu đề phần trong Sidebar (trải dài hết 5 cột)
        html += `<div class="nav-part-header">${partLabel}</div>`;

        partQ.forEach((q, idx) => {
            let isAns = false;
            if (q.type === 'mcq') isAns = state.answers[q.id] !== undefined;
            else if (q.type === 'sa') isAns = state.answers[q.id] !== undefined && state.answers[q.id] !== '';
            else if (q.type === 'tf') {
                const a = state.answers[q.id];
                isAns = a && Object.keys(a).length === 4;
            }

            // idx + 1 giúp đánh số đếm lại từ 1 cho từng phần
            html += `<div class="nav-btn ${isAns ? 'answered' : ''}" id="nav_${q.id}" onclick="scrollToQuestion('${q.id}')">${idx + 1}</div>`;
        });
    });

    grid.innerHTML = html;
}
function scrollToQuestion(qId) {
    const el = document.getElementById(`q_${qId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function selectOption(qId, val, labelEl) {
    if (state.submitted) return;
    state.answers[qId] = val;
    const parent = labelEl.closest('.options-grid');
    parent.querySelectorAll('.option-label').forEach(el => el.classList.remove('selected'));
    labelEl.classList.add('selected');
    saveData();
    renderNav();
}

function selectTF(qId, sIdx, val) {
    if (state.submitted) return;
    if (!state.answers[qId]) state.answers[qId] = {};
    state.answers[qId][sIdx] = val;
    saveData();
    renderNav();
}

function inputSA(qId, val) {
    if (state.submitted) return;
    state.answers[qId] = val.trim().replace(',', '.');
    saveData();
    renderNav();
}

function startTimer() {
    if (timer) clearInterval(timer);
    
    // Hiển thị đồng hồ nổi khi bắt đầu làm bài
    const timerBadge = document.getElementById('timer-badge');
    if (timerBadge) timerBadge.style.display = 'flex';

    updateTimerUI();
    timer = setInterval(() => {
        if (state.timeRemaining <= 0) {
            clearInterval(timer);
            state.timeRemaining = 0;
            updateTimerUI();
            alert('Thời gian làm bài đã hết! Hệ thống sẽ tự động nộp bài.');
            submitTest(true);
        } else {
            state.timeRemaining--;
            updateTimerUI();
            if (state.timeRemaining % 5 === 0) saveData();
        }
    }, 1000);
}

function updateTimerUI() {
    let t = parseInt(state.timeRemaining, 10);
    if (isNaN(t) || t < 0) t = 0;

    const m = Math.floor(t / 60).toString().padStart(2, '0');
    const s = (t % 60).toString().padStart(2, '0');
    
    const countdownEl = document.getElementById('countdown');
    const timerBox = document.getElementById('timerBox');
    
    // Khai báo phần tử đồng hồ nổi
    const timerBadge = document.getElementById('timer-badge');
    const timerBadgeText = document.querySelector('#timer-badge span');
    
    const timeString = `${m}:${s}`;
    
    if (countdownEl) countdownEl.innerText = timeString;
    if (timerBadgeText) timerBadgeText.innerText = timeString;
    
    if (timerBox) {
        timerBox.classList.remove('timer-warning', 'timer-danger');
        if (t <= 300) timerBox.classList.add('timer-danger');
        else if (t <= 600) timerBox.classList.add('timer-warning');
    }

    // Kích hoạt chớp đỏ trên đồng hồ nổi khi còn dưới 5 phút (300 giây)
    if (timerBadge) {
        if (t <= 300) {
            timerBadge.classList.add('timer-warning-active');
        } else {
            timerBadge.classList.remove('timer-warning-active');
        }
    }
}

function saveData() {
    state.name = document.getElementById('studentName').value;
    state.cls = document.getElementById('studentClass').value;
    state.sbd = document.getElementById('studentSbd').value; // Lưu SBD
    localStorage.setItem('mathTestState_v2', JSON.stringify(state));
}
function loadState() {
    const saved = localStorage.getItem('mathTestState_v2');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
        } catch (e) {
            console.error('Lỗi khi đọc bài làm từ lưu trữ', e);
        }
    }

    // Bảo vệ biến timeRemaining chống lỗi NaN:NaN
    let t = parseInt(state.timeRemaining, 10);
    if (isNaN(t) || t <= 0) {
        state.timeRemaining = state.submitted ? 0 : 90 * 60;
    } else {
        state.timeRemaining = t;
    }

 document.getElementById('studentName').value = state.name || '';
    document.getElementById('studentClass').value = state.cls || '';
    document.getElementById('studentSbd').value = state.sbd || ''; // Nạp SBD
}

function resetTest() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ bài làm và bắt đầu lại?')) {
        localStorage.removeItem('mathTestState_v2');
        location.reload();
    }
}

function openPdfFile() {
    window.open('dethi.pdf', '_blank');
}

function submitTest(force = false) {
    if (!force && !state.submitted) {
        if (!confirm('Bạn có chắc chắn muốn nộp bài?\nSau khi nộp, bạn sẽ không thể thay đổi đáp án.')) return;
    }

    if (timer) clearInterval(timer);
    state.submitted = true;
    saveData();
    showResults();
}

function showResults() {
    const timerBadge = document.getElementById('timer-badge');
	if (timerBadge) timerBadge.style.display = 'none';
	document.getElementById('btnSubmit').classList.add('hidden');
    const btnSol = document.getElementById('btnSolution');
    if (btnSol) btnSol.classList.remove('hidden');

    let finalScore = 0; // Thêm biến lưu điểm chuẩn
    let correctFullTotal = 0; // Đếm số câu đúng tuyệt đối (để thống kê)
    let totalQuestions = questionsData.length;

    questionsData.forEach(q => {
        const resEl = document.getElementById(`res_${q.id}`);
        const navEl = document.getElementById(`nav_${q.id}`);
        let isCorrect = false;
        let userAns = state.answers[q.id];

        resEl.classList.remove('hidden');

        if (q.type === 'mcq') {
            isCorrect = (userAns === q.answer);
            if (isCorrect) {
                correctFullTotal++;
                finalScore += 0.25; // Cộng 0.25đ môn Toán
            }
            const labels = ['A', 'B', 'C', 'D'];
            resEl.innerHTML = isCorrect 
                ? `<span style="color:var(--success);font-weight:bold;">✓ Đúng!</span>`
                : `<span style="color:var(--danger);font-weight:bold;">✗ Sai!</span>  Đáp án đúng: <strong>${labels[q.answer]}</strong>.`;
                
        } else if (q.type === 'tf') {
            let correctStmts = 0;
            let html = '<strong>Kết quả chi tiết mệnh đề:</strong><br>';
            q.answer.forEach((correctAns, idx) => {
                const uAns = userAns ? userAns[idx] : undefined;
                const stmtLabel = String.fromCharCode(97 + idx);
                if (uAns === correctAns) {
                    correctStmts++;
                    html += `<span style="color:var(--success)">✓ ${stmtLabel}) Đúng</span><br>`;
                } else {
                    html += `<span style="color:var(--danger)">✗ ${stmtLabel}) Sai</span> (Đáp án chuẩn: <strong>${correctAns ? 'Đúng' : 'Sai'}</strong>)<br>`;
                }
            });
            
            // Tính điểm thành phần Phần 2 theo ba-rem của Bộ
            if (correctStmts === 1) finalScore += 0.1;
            else if (correctStmts === 2) finalScore += 0.25;
            else if (correctStmts === 3) finalScore += 0.5;
            else if (correctStmts === 4) finalScore += 1.0;

            isCorrect = (correctStmts === 4);
            if (isCorrect) correctFullTotal++;
            resEl.innerHTML = html;
            
        } else if (q.type === 'sa') {
            const numUserAns = parseFloat(userAns);
            isCorrect = (!isNaN(numUserAns) && Math.abs(numUserAns - q.answer) < 0.01);
            if (isCorrect) {
                correctFullTotal++;
                finalScore += 0.5; // Cộng 0.5đ môn Toán
            }
            resEl.innerHTML = isCorrect
                ? `<span style="color:var(--success);font-weight:bold;">✓ Đúng!</span> Đáp số: <strong>${q.answer}</strong>`
                : `<span style="color:var(--danger);font-weight:bold;">✗ Sai!</span> Đáp số của bạn: <strong>${userAns || 'Chưa nhập'}</strong>. Đáp án đúng: <strong>${q.answer}</strong>`;
        }

        if (navEl) {
            navEl.className = `nav-btn ${isCorrect ? 'correct' : 'wrong'}`;
        }
    });

    const summary = document.getElementById('resultSummary');
    summary.classList.remove('hidden');

    summary.innerHTML = `
    <h3 style="margin-top:0;color:var(--primary);">KẾT QUẢ BÀI LÀM</h3>
    <p>Họ tên: <strong>${state.name || '---'}</strong> | Lớp: <strong>${state.cls || '---'}</strong> | SBD: <strong>${state.sbd || '---'}</strong></p>
    <p style="font-size:1.2rem;">Tổng điểm: <strong style="color:var(--danger);font-size:1.5rem;">${finalScore.toFixed(2)}</strong> / 10</p>
    <p>Số câu đúng hoàn toàn: <strong>${correctFullTotal} / ${totalQuestions}</strong> câu</p>
`;

    triggerMathJax();
}
function openSolutionPdf() {
    window.open('DA.pdf', '_blank');
}
function triggerMathJax() {
    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise();
    }
}

window.onload = initApp;