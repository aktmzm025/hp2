// River Dice 공통 JavaScript 함수들

// 전역 변수
let currentModal = null;

// 공통 유틸리티 함수들
const Utils = {
    // 요소 선택자
    $(selector) {
        return document.querySelector(selector);
    },
    
    $$(selector) {
        return document.querySelectorAll(selector);
    },
    
    // 클래스 토글
    toggleClass(element, className) {
        element.classList.toggle(className);
    },
    
    // 랜덤 숫자 생성
    random(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // 숫자 포맷팅
    formatNumber(num) {
        return num.toLocaleString();
    },
    
    // 현재 시간 포맷팅
    formatTime() {
        return new Date().toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
};

// 알림 시스템
const Notification = {
    show(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    },
    
    success(message) { this.show(message, 'success'); },
    error(message) { this.show(message, 'error'); },
    info(message) { this.show(message, 'info'); }
};

// 모달 시스템
const Modal = {
    open(modalId, content = null) {
        const modal = Utils.$(`#${modalId}`);
        if (!modal) return;
        
        if (content) {
            const contentElement = modal.querySelector('.modal-body') || modal.querySelector('#' + modalId.replace('Modal', 'Details'));
            if (contentElement) contentElement.innerHTML = content;
        }
        
        modal.style.display = 'block';
        currentModal = modalId;
        document.body.style.overflow = 'hidden';
    },
    
    close(modalId = null) {
        const targetModal = modalId || currentModal;
        if (!targetModal) return;
        
        const modal = Utils.$(`#${targetModal}`);
        if (modal) {
            modal.style.display = 'none';
            currentModal = null;
            document.body.style.overflow = 'auto';
        }
    },
    
    closeAll() {
        Utils.$$('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        currentModal = null;
        document.body.style.overflow = 'auto';
    }
};

// 로딩 시스템
const Loading = {
    show(message = '처리중...') {
        let overlay = Utils.$('#loadingOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'loadingOverlay';
            overlay.className = 'loading-overlay';
            overlay.innerHTML = `
                <div class="loading-spinner">
                    <div class="spinner"></div>
                    <p>${message}</p>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        overlay.style.display = 'flex';
    },
    
    hide() {
        const overlay = Utils.$('#loadingOverlay');
        if (overlay) overlay.style.display = 'none';
    }
};

// 폼 유틸리티
const Form = {
    validate(formElement) {
        const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showError(input, '필수 항목입니다.');
                isValid = false;
            } else {
                this.clearError(input);
            }
        });
        
        return isValid;
    },
    
    showError(input, message) {
        this.clearError(input);
        input.style.borderColor = '#ff6b6b';
        
        const error = document.createElement('div');
        error.className = 'validation-message error';
        error.textContent = message;
        input.parentElement.appendChild(error);
    },
    
    clearError(input) {
        input.style.borderColor = '#ddd';
        const error = input.parentElement.querySelector('.validation-message');
        if (error) error.remove();
    },
    
    reset(formElement) {
        formElement.reset();
        const errors = formElement.querySelectorAll('.validation-message');
        errors.forEach(error => error.remove());
        
        const inputs = formElement.querySelectorAll('input, select, textarea');
        inputs.forEach(input => input.style.borderColor = '#ddd');
    }
};

// 애니메이션 유틸리티
const Animation = {
    fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.min(progress / duration, 1);
            
            element.style.opacity = opacity;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    slideUp(element, duration = 300) {
        const height = element.offsetHeight;
        element.style.height = height + 'px';
        element.style.overflow = 'hidden';
        element.style.transition = `height ${duration}ms ease`;
        
        setTimeout(() => {
            element.style.height = '0px';
            setTimeout(() => {
                element.style.display = 'none';
                element.style.height = '';
                element.style.overflow = '';
                element.style.transition = '';
            }, duration);
        }, 10);
    }
};

// 스토리지 유틸리티
const Storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.warn('localStorage not available');
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.warn('localStorage not available');
        }
    }
};

// 이벤트 시스템
const Events = {
    on(element, event, handler) {
        element.addEventListener(event, handler);
    },
    
    off(element, event, handler) {
        element.removeEventListener(event, handler);
    },
    
    once(element, event, handler) {
        const onceHandler = (e) => {
            handler(e);
            element.removeEventListener(event, onceHandler);
        };
        element.addEventListener(event, onceHandler);
    },
    
    delegate(parent, selector, event, handler) {
        parent.addEventListener(event, (e) => {
            if (e.target.matches(selector)) {
                handler(e);
            }
        });
    }
};

// 공통 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 모달 외부 클릭시 닫기
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            Modal.close();
        }
    });
    
    // ESC 키로 모달 닫기
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && currentModal) {
            Modal.close();
        }
    });
    
    // 모든 .close 버튼에 이벤트 추가
    Events.delegate(document, '.close', 'click', () => Modal.close());
    
    // 폼 실시간 유효성 검사
    Events.delegate(document, 'input[required]', 'blur', function(e) {
        if (!e.target.value.trim()) {
            Form.showError(e.target, '필수 항목입니다.');
        } else {
            Form.clearError(e.target);
        }
    });
    
    // 이메일 유효성 검사
    Events.delegate(document, 'input[type="email"]', 'input', function(e) {
        const email = e.target.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email && !emailRegex.test(email)) {
            Form.showError(e.target, '올바른 이메일 형식이 아닙니다.');
        } else {
            Form.clearError(e.target);
        }
    });
    
    // 부드러운 스크롤
    Events.delegate(document, 'a[href^="#"]', 'click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 전역에서 사용할 수 있도록 export
window.Utils = Utils;
window.Notification = Notification;
window.Modal = Modal;
window.Loading = Loading;
window.Form = Form;
window.Animation = Animation;
window.Storage = Storage;
window.Events = Events;