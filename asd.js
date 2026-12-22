// asd.js
// Client-side validation for the login/signup forms used across this site.
// Applies generically to every <form class="input-group"> found on the page
// (student/eatery login and register forms), so one script covers all of
// them without depending on page-specific field ids.

(function () {
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/;
    var MIN_PASSWORD_LENGTH = 6;

    function isValidEmail(value) {
        if (!EMAIL_PATTERN.test(value)) {
            return false;
        }
        var domain = value.slice(value.indexOf('@') + 1);
        var dotIndex = domain.indexOf('.');
        return dotIndex > 0 && dotIndex < domain.length - 1;
    }

    function clearFieldError(field) {
        field.classList.remove('input-error');
        var next = field.nextElementSibling;
        if (next && next.classList && next.classList.contains('error-text')) {
            next.parentNode.removeChild(next);
        }
    }

    function showFieldError(field, message) {
        clearFieldError(field);
        field.classList.add('input-error');
        var error = document.createElement('small');
        error.className = 'error-text';
        error.textContent = message;
        field.insertAdjacentElement('afterend', error);
    }

    function validateField(field) {
        if (field.type === 'checkbox') {
            if (field.required && !field.checked) {
                showFieldError(field, 'You must check this box to continue.');
                return false;
            }
            clearFieldError(field);
            return true;
        }

        var value = field.value.trim();

        if (field.required && value === '') {
            showFieldError(field, 'This field is required.');
            return false;
        }

        if (field.type === 'email' && value !== '' && !isValidEmail(value)) {
            showFieldError(field, 'Enter a valid email address.');
            return false;
        }

        if (field.type === 'password' && value !== '') {
            var minLength = Number.parseInt(field.getAttribute('minlength'), 10) || MIN_PASSWORD_LENGTH;
            if (value.length < minLength) {
                showFieldError(field, 'Password must be at least ' + minLength + ' characters long.');
                return false;
            }
        }

        clearFieldError(field);
        return true;
    }

    function validateForm(form) {
        var isValid = true;
        var fields = form.querySelectorAll('input');
        for (var i = 0; i < fields.length; i++) {
            if (!validateField(fields[i])) {
                isValid = false;
            }
        }
        return isValid;
    }

    function onDomReady() {
        var forms = document.querySelectorAll('form.input-group');
        forms.forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!validateForm(form)) {
                    event.preventDefault();
                }
            });

            var fields = form.querySelectorAll('input');
            fields.forEach(function (field) {
                field.addEventListener('blur', function () {
                    validateField(field);
                });
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onDomReady);
    } else {
        onDomReady();
    }
})();
