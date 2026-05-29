// Authentication page scripts (login & register)

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
});

async function handleLogin(e) {
  e.preventDefault();
  showLoading();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  try {
    const data = await apiFetch(`${API.auth}/login`, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (data.success) {
      showToast('Welcome back!');
      setTimeout(() => {
        const redirect = new URLSearchParams(window.location.search).get('redirect') || '/';
        window.location.href = redirect;
      }, 1000);
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast(err.message || 'Login failed. Please try again.', 'error');
  } finally {
    hideLoading();
  }
}

async function handleRegister(e) {
  e.preventDefault();
  showLoading();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (password !== confirmPassword) {
    hideLoading();
    showToast('Passwords do not match', 'error');
    return;
  }

  try {
    const data = await apiFetch(`${API.auth}/register`, {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });

    if (data.success) {
      showToast('Account created successfully!');
      setTimeout(() => (window.location.href = '/'), 1000);
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast(err.message || 'Registration failed. Please try again.', 'error');
  } finally {
    hideLoading();
  }
}
