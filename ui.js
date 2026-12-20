// ===================================
// UI MODULE
// Handles all UI updates and animations
// ===================================

export class UI {

    static showToast(message, type = 'info') {
        const toastContainer = document.querySelector('.toast-container');

        const toastId = 'toast-' + Date.now();
        const iconMap = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');
        toast.id = toastId;

        toast.innerHTML = `
            <div class="toast-header">
                <strong class="me-auto">${iconMap[type]} ${type.charAt(0).toUpperCase() + type.slice(1)}</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body">${message}</div>
        `;

        toastContainer.appendChild(toast);

        const bsToast = new bootstrap.Toast(toast, {
            autohide: true,
            delay: 5000
        });

        bsToast.show();

        toast.addEventListener('hidden.bs.toast', () => {
            toast.remove();
        });
    }

    static showLoading(show = true) {
        const overlay = document.getElementById('loadingOverlay');
        if (show) {
            overlay.classList.add('show');
        } else {
            overlay.classList.remove('show');
        }
    }

    static updateStats(total, remaining, winners) {
        const totalEl = document.getElementById('totalEmployees');
        const remainingEl = document.getElementById('remainingEmployees');
        const winnersEl = document.getElementById('totalWinners');

        this.animateNumber(totalEl, parseInt(totalEl.textContent) || 0, total);
        this.animateNumber(remainingEl, parseInt(remainingEl.textContent) || 0, remaining);
        this.animateNumber(winnersEl, parseInt(winnersEl.textContent) || 0, winners);
    }

    static animateNumber(element, from, to) {
        const duration = 500;
        const steps = 20;
        const stepValue = (to - from) / steps;
        const stepDuration = duration / steps;

        let current = from;
        let step = 0;

        const interval = setInterval(() => {
            step++;
            current += stepValue;

            if (step >= steps) {
                element.textContent = to;
                clearInterval(interval);
            } else {
                element.textContent = Math.round(current);
            }
        }, stepDuration);
    }

    static displayFileInfo(fileName, rowCount) {
        const fileInfo = document.getElementById('fileInfo');
        fileInfo.innerHTML = `
            <strong>✓ File loaded successfully!</strong><br>
            📁 <strong>${this.escapeHtml(fileName)}</strong> - ${rowCount} valid employees found
        `;
        fileInfo.classList.add('show');
    }

    static displayEmployeesList(employees, language) {
        const list = document.getElementById('employeesList');

        if (employees.length === 0) {
            list.innerHTML = `
                <div class="empty-state-modern">
                    <div class="empty-icon-modern">🎉</div>
                    <div class="empty-text-modern">All employees have won!</div>
                </div>
            `;
            return;
        }

        list.innerHTML = employees.map((emp, index) => `
            <div class="result-item" style="animation-delay: ${index * 0.05}s">
                <div class="result-item-name">${this.escapeHtml(language === 'arabic' ? emp.nameAr : emp.nameEn)}</div>
                <div class="result-item-id">ID: ${this.escapeHtml(emp.id)}</div>
            </div>
        `).join('');
    }

    static displayWinnersList(winners, language) {
        const list = document.getElementById('winnersList');

        if (winners.length === 0) {
            list.innerHTML = `
                <div class="empty-state-modern">
                    <div class="empty-icon-modern">🎲</div>
                    <div class="empty-text-modern">No winners yet. Start drawing!</div>
                </div>
            `;
            return;
        }

        list.innerHTML = winners.map((winner, index) => `
            <div class="result-item" style="animation-delay: ${index * 0.05}s">
                <span class="result-item-number">${index + 1}</span>
                <div style="display: inline-block; vertical-align: middle;">
                    <div class="result-item-name">${this.escapeHtml(language === 'arabic' ? winner.nameAr : winner.nameEn)}</div>
                    <div class="result-item-id">ID: ${this.escapeHtml(winner.id)}</div>
                </div>
            </div>
        `).join('');
    }

    static displayWinner(winner, language) {
        const display = document.getElementById('winnerDisplay');

        display.innerHTML = `
            <div class="winner-card-modern">
                <div class="winner-badge-modern">⚡ WINNER ⚡</div>
                <div class="winner-name-modern">${this.escapeHtml(language === 'arabic' ? winner.nameAr : winner.nameEn)}</div>
                <div class="winner-id-modern">ID: ${this.escapeHtml(winner.id)}</div>
            </div>
        `;

        this.createConfetti();
        this.playWinnerAnimation();
    }

    static createConfetti() {
        const colors = ['#00f0ff', '#ff00ea', '#39ff14', '#f0ff00', '#bf00ff'];
        const confettiCount = 60;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = Math.random() * 10 + 5 + 'px';
                confetti.style.height = confetti.style.width;
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-50px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confetti.style.opacity = '0.8';
                confetti.style.zIndex = '999999';
                confetti.style.pointerEvents = 'none';
                confetti.style.boxShadow = `0 0 10px ${confetti.style.backgroundColor}`;

                const fallDuration = Math.random() * 3 + 2;
                const swayAmount = Math.random() * 200 - 100;
                const rotation = Math.random() * 720;

                confetti.style.animation = `confettiFall ${fallDuration}s ease-out forwards`;

                document.body.appendChild(confetti);

                const keyframes = `
                    @keyframes confettiFall {
                        0% {
                            transform: translateY(0) translateX(0) rotate(0deg);
                            opacity: 0.8;
                        }
                        100% {
                            transform: translateY(100vh) translateX(${swayAmount}px) rotate(${rotation}deg);
                            opacity: 0;
                        }
                    }
                `;

                const style = document.createElement('style');
                style.textContent = keyframes;
                document.head.appendChild(style);

                setTimeout(() => {
                    confetti.remove();
                    style.remove();
                }, fallDuration * 1000);
            }, i * 30);
        }
    }

    static playWinnerAnimation() {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUKXh8bllHAU2jdXxy3cpBSl+zPLaizsKElyx6OyrWBUIRp3e8sFuIQUqgM3y2Ik3CBtpvfDknE4MDlCl4fG5ZRwFNo3V8ct3KQUpfszy2os7ChJcsevsq1gVCEad3vLBbiEFK4DN8tiJNwgcab3w5JxODA5QpOHxuWYcBTaN1fHLdykFKX7M8tqLOwoSXLHr7KtYFQhGnd7ywW4hBSuAzfLYiTcIG2m98OScTgwOUKTh8bllHAU2jdXxy3cpBSl+zPLaizsKElyx6+yrWBUIRp3e8sFuIQUrgM3y2Ik3CBtpvfDknE4MDlCk4fG5ZhwFNo3V8ct3KQUpfsz');
    }

    static clearWinnerDisplay() {
        const display = document.getElementById('winnerDisplay');
        display.innerHTML = '';
    }

    static updateDrawButton(enabled) {
        const button = document.getElementById('drawButton');
        button.disabled = !enabled;
    }

    static updateActionButtons(hasData) {
        const resetButton = document.getElementById('resetButton');
        const exportButton = document.getElementById('exportButton');

        resetButton.disabled = !hasData;
        exportButton.disabled = !hasData;
    }

    static setupDragAndDrop(uploadArea, fileInput, onFileSelected) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => {
                uploadArea.classList.add('drag-over');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => {
                uploadArea.classList.remove('drag-over');
            });
        });

        uploadArea.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                fileInput.files = files;
                onFileSelected(files[0]);
            }
        });
    }

    static escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    static setDirection(language) {
        const body = document.body;
        const html = document.documentElement;

        if (language === 'arabic') {
            body.setAttribute('dir', 'rtl');
            html.setAttribute('dir', 'rtl');
        } else {
            body.setAttribute('dir', 'ltr');
            html.setAttribute('dir', 'ltr');
        }
    }
}