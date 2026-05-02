// ====== Global State ====== 
let userState = {
    email: '',
    class: '',
    testType: '',
    testDate: '',
    totalMarks: 0,
    yourMarks: 0,
    subjects: [],
    questions: [],
    tests: []
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadUserState();
    setupOTPInputs();
    setDefaultDate();
    
    if (userState.email) {
        goToDashboard();
    } else {
        showScreen('screen-welcome');
    }
});

// ====== Screen Navigation ====== 
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function goToLogin() {
    showScreen('screen-login');
}

function simulateGmailLogin() {
    const email = document.getElementById('email-input').value;
    if (!email) {
        alert('Please enter your email');
        return;
    }
    userState.email = email;
    document.getElementById('otp-email').textContent = email;
    startOTPTimer();
    showScreen('screen-otp');
}

function startOTPTimer() {
    let timeLeft = 60;
    const timerElement = document.getElementById('timer');
    
    const interval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(interval);
            timerElement.textContent = 'Expired';
        }
    }, 1000);
}

function setupOTPInputs() {
    const inputs = document.querySelectorAll('.otp-input');
    inputs.forEach((input, index) => {
        input.addEventListener('keyup', (e) => {
            if (e.key === 'Backspace') {
                input.value = '';
                if (index > 0) inputs[index - 1].focus();
            } else if (/^[0-9]$/.test(e.key)) {
                input.value = e.key;
                if (index < inputs.length - 1) inputs[index + 1].focus();
            }
        });
    });
}

function verifyOTP() {
    const otp = Array.from(document.querySelectorAll('.otp-input'))
        .map(input => input.value)
        .join('');
    
    if (otp.length !== 6) {
        alert('Please enter a valid OTP');
        return;
    }
    
    // Simulate OTP verification
    showScreen('screen-class');
}

function selectClass(classNum) {
    userState.class = classNum;
    document.querySelectorAll('.class-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.class-card').classList.add('selected');
    document.getElementById('class-continue-btn').disabled = false;
}

function continueFromClass() {
    showScreen('screen-testtype');
}

function skipTestType() {
    showScreen('screen-testdetails');
}

function continueFromTestType() {
    const selected = document.querySelector('input[name="testtype"]:checked');
    if (selected) {
        userState.testType = selected.value;
    }
    showScreen('screen-testdetails');
}

function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('test-date').value = today;
}

function continueFromTestDetails() {
    const date = document.getElementById('test-date').value;
    const total = document.getElementById('total-marks').value;
    const yours = document.getElementById('your-marks').value;
    
    if (!date || !total || !yours) {
        alert('Please fill in all fields');
        return;
    }
    
    userState.testDate = date;
    userState.totalMarks = parseInt(total);
    userState.yourMarks = parseInt(yours);
    
    showScreen('screen-upload');
}

function handleFileUpload(type) {
    const fileInput = document.getElementById(`${type}-file`);
    const file = fileInput.files[0];
    
    if (file) {
        const filename = file.name;
        const previewId = `${type}-preview`;
        const filenameId = `${type}-filename`;
        
        document.getElementById(filenameId).textContent = filename;
        document.getElementById(previewId).style.display = 'flex';
    }
}

function removeFile(type) {
    const fileInput = document.getElementById(`${type}-file`);
    fileInput.value = '';
    document.getElementById(`${type}-preview`).style.display = 'none';
}

function skipUpload() {
    showScreen('screen-subjects');
}

function continueFromUpload() {
    showScreen('screen-subjects');
}

function continueFromSubjects() {
    const selected = Array.from(document.querySelectorAll('input[name="subjects"]:checked'))
        .map(input => input.value);
    
    if (selected.length === 0) {
        alert('Please select at least one subject');
        return;
    }
    
    userState.subjects = selected;
    generateQuestionsList();
    showScreen('screen-questions');
}

function generateQuestionsList() {
    const questionsList = document.getElementById('questions-list');
    questionsList.innerHTML = '';
    
    // Generate 10 sample questions
    userState.questions = [];
    for (let i = 1; i <= 10; i++) {
        const subject = userState.subjects[Math.floor(Math.random() * userState.subjects.length)];
        userState.questions.push({
            id: i,
            section: 'A',
            subject: subject,
            status: null,
            topic: '',
            reason: ''
        });
    }
    
    userState.questions.forEach(q => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-item';
        questionDiv.id = `question-${q.id}`;
        questionDiv.innerHTML = `
            <div class="question-header">Q.${q.id} (${q.subject.charAt(0).toUpperCase() + q.subject.slice(1)}) - Section A</div>
            <div class="question-actions">
                <button class="question-btn correct" onclick="markQuestion(${q.id}, 'correct')">✓ Correct</button>
                <button class="question-btn incorrect" onclick="markQuestion(${q.id}, 'incorrect')">✕ Incorrect</button>
                <button class="question-btn unattempted" onclick="markQuestion(${q.id}, 'unattempted')">? Unattempted</button>
            </div>
            <div class="question-status" style="display: none;"></div>
        `;
        questionsList.appendChild(questionDiv);
    });
}

function markQuestion(id, status) {
    const question = userState.questions.find(q => q.id === id);
    if (question) {
        question.status = status;
        const questionDiv = document.getElementById(`question-${id}`);
        const statusDiv = questionDiv.querySelector('.question-status');
        
        const statusText = status === 'correct' ? '✓ Marked as Correct' 
                          : status === 'incorrect' ? '✕ Marked as Incorrect'
                          : '? Marked as Unattempted';
        
        statusDiv.textContent = statusText;
        statusDiv.style.display = 'block';
        
        // Highlight the button that was clicked
        questionDiv.querySelectorAll('.question-btn').forEach(btn => {
            btn.style.opacity = '0.5';
        });
        event.target.style.opacity = '1';
    }
}

function continueFromQuestions() {
    const unanswered = userState.questions.filter(q => q.status === null);
    if (unanswered.length > 0) {
        const confirm = window.confirm(`${unanswered.length} question(s) not marked. Continue anyway?`);
        if (!confirm) return;
    }
    
    generateAnalysis();
    showScreen('screen-analysis');
}

function generateAnalysis() {
    const totalQuestions = userState.questions.length;
    const correctQuestions = userState.questions.filter(q => q.status === 'correct').length;
    const incorrectQuestions = userState.questions.filter(q => q.status === 'incorrect').length;
    const unattemptedQuestions = userState.questions.filter(q => q.status === 'unattempted').length;
    
    const accuracy = totalQuestions > 0 ? Math.round((correctQuestions / totalQuestions) * 100) : 0;
    
    // Update overall score
    document.getElementById('overall-score').textContent = accuracy + '%';
    document.getElementById('marks-scored').textContent = userState.yourMarks;
    document.getElementById('total-marks-display').textContent = userState.totalMarks;
    
    // Calculate subject-wise accuracy
    const subjectAccuracy = {};
    userState.subjects.forEach(subject => {
        const subjectQuestions = userState.questions.filter(q => q.subject === subject);
        const correct = subjectQuestions.filter(q => q.status === 'correct').length;
        const acc = subjectQuestions.length > 0 ? Math.round((correct / subjectQuestions.length) * 100) : 0;
        subjectAccuracy[subject] = acc;
    });
    
    // Display subject-wise accuracy
    const subjectAccuracyDiv = document.getElementById('subject-accuracy');
    subjectAccuracyDiv.innerHTML = '';
    Object.entries(subjectAccuracy).forEach(([subject, acc]) => {
        const subjectItem = document.createElement('div');
        subjectItem.className = 'subject-item';
        subjectItem.innerHTML = `
            <span class="subject-name">${subject.charAt(0).toUpperCase() + subject.slice(1)}</span>
            <span class="subject-accuracy">${acc}%</span>
        `;
        subjectAccuracyDiv.appendChild(subjectItem);
    });
    
    // Generate AI Feedback (after every 2 tests)
    const testCount = userState.tests.length + 1;
    if (testCount % 2 === 0) {
        document.getElementById('advanced-analysis').style.display = 'block';
        generateAIFeedback(accuracy, subjectAccuracy, correctQuestions, incorrectQuestions, unattemptedQuestions);
    } else {
        document.getElementById('advanced-analysis').style.display = 'none';
    }
    
    // Save test to history
    const test = {
        date: userState.testDate,
        totalMarks: userState.totalMarks,
        yourMarks: userState.yourMarks,
        accuracy: accuracy,
        subjects: userState.subjects,
        questions: [...userState.questions]
    };
    userState.tests.push(test);
    saveUserState();
}

function generateAIFeedback(accuracy, subjectAccuracy, correct, incorrect, unattempted) {
    let feedback = "Hey there! 👋\n\n";
    
    if (accuracy >= 80) {
        feedback += `Excellent work! You scored ${accuracy}% - that's outstanding! `;
    } else if (accuracy >= 60) {
        feedback += `Good effort! You scored ${accuracy}% - you're on the right track! `;
    } else {
        feedback += `Keep pushing! You scored ${accuracy}% - there's room for improvement. `;
    }
    
    // Analyze weak areas
    const weakSubjects = Object.entries(subjectAccuracy)
        .filter(([_, acc]) => acc < 50)
        .map(([subject, _]) => subject);
    
    if (weakSubjects.length > 0) {
        feedback += `\n\nFocus areas:\n`;
        weakSubjects.forEach(subject => {
            feedback += `• ${subject.charAt(0).toUpperCase() + subject.slice(1)}: Needs more practice\n`;
        });
    }
    
    // Time pressure analysis
    const unattemptedPercentage = (unattempted / (correct + incorrect + unattempted)) * 100;
    if (unattemptedPercentage > 20) {
        feedback += `\n⏱️ You left ${unattempted} questions unattempted. Consider working on time management for next test.`;
    }
    
    feedback += `\n\nKeep practicing consistently. You're making progress! 🚀`;
    
    document.getElementById('ai-feedback').textContent = feedback;
}

function startNewTest() {
    // Reset form
    document.getElementById('total-marks').value = '';
    document.getElementById('your-marks').value = '';
    document.querySelectorAll('input[name="subjects"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[name="testtype"]').forEach(rb => rb.checked = false);
    
    showScreen('screen-testdetails');
}

function viewDashboard() {
    goToDashboard();
}

function goToDashboard() {
    updateDashboard();
    showScreen('screen-dashboard');
    document.getElementById('nav-profile').classList.remove('hidden');
    document.getElementById('nav-logout').classList.remove('hidden');
}

function updateDashboard() {
    const userInfoDiv = document.getElementById('user-info');
    userInfoDiv.textContent = `Class ${userState.class} • ${userState.email.split('@')[0]}`;
    
    const totalTests = userState.tests.length;
    document.getElementById('total-tests').textContent = totalTests;
    
    if (totalTests > 0) {
        const avgScore = Math.round(
            userState.tests.reduce((sum, test) => sum + test.accuracy, 0) / totalTests
        );
        document.getElementById('avg-score').textContent = avgScore + '%';
    } else {
        document.getElementById('avg-score').textContent = '0%';
    }
    
    // Display test history
    const testsHistoryDiv = document.getElementById('tests-history');
    testsHistoryDiv.innerHTML = '';
    
    if (userState.tests.length === 0) {
        testsHistoryDiv.innerHTML = '<p style="text-align: center; color: var(--gray);">No tests yet. Add your first test to get started!</p>';
    } else {
        userState.tests.slice().reverse().forEach((test, index) => {
            const testItem = document.createElement('div');
            testItem.className = 'test-item';
            const testNumber = userState.tests.length - index;
            testItem.innerHTML = `
                <div class="test-info">
                    <div class="test-date">Test ${testNumber} • ${new Date(test.date).toLocaleDateString()}</div>
                    <div class="test-score">${test.accuracy}%</div>
                </div>
            `;
            testsHistoryDiv.appendChild(testItem);
        });
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        userState = {
            email: '',
            class: '',
            testType: '',
            testDate: '',
            totalMarks: 0,
            yourMarks: 0,
            subjects: [],
            questions: [],
            tests: []
        };
        saveUserState();
        document.getElementById('nav-profile').classList.add('hidden');
        document.getElementById('nav-logout').classList.add('hidden');
        document.getElementById('email-input').value = '';
        showScreen('screen-welcome');
    }
}

// ====== Local Storage ====== 
function saveUserState() {
    localStorage.setItem('gradianUserState', JSON.stringify(userState));
}

function loadUserState() {
    const saved = localStorage.getItem('gradianUserState');
    if (saved) {
        userState = JSON.parse(saved);
    }
}

// Prevent accidental data loss
window.addEventListener('beforeunload', saveUserState);
