console.log("script.js подключён")
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('fstbttn');
    const block = document.getElementById('secretBlock');

    button.addEventListener('click', function() {
        if (block.style.display === 'none') {
            block.style.display = 'block';
            button.textContent = 'Скрыть';
        } else {
            block.style.display = 'none';
            button.textContent = 'Нажать';
        }
    });
    const menu = document.getElementById('menu');
    const mainNav = document.getElementById('mainNav');

    menu.addEventListener('click', () => {
        mainNav.classList.toggle('open');
        const isExpanded = menu.getAttribute('aria-expanded') === 'true';
        menu.setAttribute('aria-expanded', !isExpanded);
    });

    const rules = {
        name: (value) => {
            const trimmed = value.trim(); 
            if (!trimmed) return 'Введите имя';
            if (trimmed.length < 2) return 'Имя — не короче 2 символов'; 
            return ''; 
        },
        email: (value) => {
            if (!value.trim()) return 'Введите e-mail';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
            if (!emailRegex.test(value)) return 'Проверьте формат: name@example.ru';
            return '';
        },
        phone: (value) => {
        if (!value.trim()) return 'Введите телефон';
            const digitsOnly = value.replace(/\D/g, ''); 
            if (digitsOnly.length !== 11) return 'Номер должен содержать 11 цифр';
            return '';
        },
        message: (value) => {
            const trimmed = value.trim();
            if (!trimmed) return 'Опишите вопрос';
            if (trimmed.length < 10) return 'Опишите вопрос: не меньше 10 символов';
            return '';
        },
        agree: (isChecked) => {
            if (!isChecked) return 'Нужно согласие на обработку данных';
            return '';
        }
    };

    function checkField(inputElement, ruleFunction, errorElementId) {
        const errorElement = document.getElementById(errorElementId);
        const valueToCheck = inputElement.type === 'checkbox' ? inputElement.checked : inputElement.value;
        const errorMessage = ruleFunction(valueToCheck);
        if (errorMessage) {
            errorElement.textContent = errorMessage;   
            inputElement.classList.add('invalid');     
            return false; 
        } else {
            errorElement.textContent = '';             
            inputElement.classList.remove('invalid');  
            return true;  
        }
    }

    const form = document.getElementById('myForm');
    form.addEventListener('submit', (event) => {
    event.preventDefault(); 
    
        const isNameValid = checkField(document.getElementById('nameInput'), rules.name, 'nameError');
        const isEmailValid = checkField(document.getElementById('emailInput'), rules.email, 'emailError');
        const isPhoneValid = checkField(document.getElementById('phoneInput'), rules.phone, 'phoneError');
        const isMsgValid = checkField(document.getElementById('msgInput'), rules.message, 'msgError');
        const isAgreeValid = checkField(document.getElementById('agreeInput'), rules.agree, 'agreeError');
    
        if (isNameValid && isEmailValid && isPhoneValid && isMsgValid && isAgreeValid) {
            alert('Форма успешно отправлена!');
            form.reset(); 
        } else {
            if (!isNameValid) {
                document.getElementById('nameInput').focus();
            } else if (!isEmailValid) {
                document.getElementById('emailInput').focus();
            } else if (!isPhoneValid) {
                document.getElementById('phoneInput').focus();
            } else if (!isMsgValid) {
                document.getElementById('msgInput').focus();
            } else if (!isAgreeValid) {
                document.getElementById('agreeInput').focus();
            }
        }
    });

    const msgInput = document.getElementById('msgInput'); 
    const charCount = document.getElementById('charCount'); 

    function updateCharCount() {
        charCount.textContent = `${msgInput.value.length} / 500`;
    }
