export const loginPage = () => `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>تسجيل الدخول | AbdouDev Admin</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔐</text></svg>">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'Cairo', sans-serif; }
    
    .gradient-bg {
      background: linear-gradient(-45deg, #1a1a2e, #16213e, #0f3460, #1a1a2e);
      background-size: 400% 400%;
      animation: gradient-shift 15s ease infinite;
    }
    
    @keyframes gradient-shift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    
    .gradient-text {
      background: linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .glass {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .form-input {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
    }
    
    .form-input:focus {
      border-color: #6366f1;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
      outline: none;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      transition: all 0.3s ease;
    }
    
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(99, 102, 241, 0.4);
    }
    
    .loader {
      border: 3px solid rgba(255, 255, 255, 0.1);
      border-top-color: #fff;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-10px); }
      75% { transform: translateX(10px); }
    }
    
    .shake { animation: shake 0.3s ease; }
  </style>
</head>
<body class="gradient-bg min-h-screen text-white flex items-center justify-center p-4">
  <div class="glass rounded-2xl p-8 w-full max-w-md">
    <div class="text-center mb-8">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <i class="fas fa-lock text-3xl"></i>
      </div>
      <h1 class="text-2xl font-bold gradient-text">لوحة التحكم</h1>
      <p class="text-gray-400 mt-2">تسجيل الدخول للمدير</p>
    </div>
    
    <form id="login-form" class="space-y-6">
      <div>
        <label class="block text-sm font-medium mb-2">اسم المستخدم</label>
        <div class="relative">
          <input 
            type="text" 
            id="username" 
            class="form-input w-full px-4 py-3 pr-12 rounded-lg text-white" 
            placeholder="أدخل اسم المستخدم"
            required
          >
          <i class="fas fa-user absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>
      
      <div>
        <label class="block text-sm font-medium mb-2">كلمة المرور</label>
        <div class="relative">
          <input 
            type="password" 
            id="password" 
            class="form-input w-full px-4 py-3 pr-12 rounded-lg text-white" 
            placeholder="أدخل كلمة المرور"
            required
          >
          <i class="fas fa-eye-slash absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer" id="toggle-password"></i>
        </div>
      </div>
      
      <div id="error-message" class="hidden bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm text-center">
        <i class="fas fa-exclamation-circle mr-2"></i>
        <span>اسم المستخدم أو كلمة المرور غير صحيحة</span>
      </div>
      
      <button type="submit" id="submit-btn" class="btn-primary w-full py-3 rounded-lg font-bold text-lg flex items-center justify-center gap-2">
        <span>تسجيل الدخول</span>
        <i class="fas fa-arrow-left"></i>
      </button>
    </form>
    
    <div class="mt-8 text-center">
      <a href="/" class="text-gray-400 hover:text-white transition">
        <i class="fas fa-arrow-right mr-2"></i>
        العودة للموقع
      </a>
    </div>
  </div>
  
  <script>
    // Toggle password visibility
    document.getElementById('toggle-password').addEventListener('click', function() {
      const passwordInput = document.getElementById('password');
      const icon = this;
      
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      }
    });
    
    // Form submission
    document.getElementById('login-form').addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const submitBtn = document.getElementById('submit-btn');
      const errorMessage = document.getElementById('error-message');
      
      // Hide error message
      errorMessage.classList.add('hidden');
      
      // Show loading
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<div class="loader mx-auto"></div>';
      
      try {
        const response = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        
        const result = await response.json();
        
        if (response.ok && result.token) {
          // Save token
          localStorage.setItem('admin_token', result.token);
          
          // Redirect to admin dashboard
          window.location.href = '/admin-abdoudev-2024';
        } else {
          throw new Error(result.error || 'Login failed');
        }
      } catch (error) {
        console.error('Login error:', error);
        
        // Show error
        errorMessage.classList.remove('hidden');
        document.getElementById('login-form').classList.add('shake');
        setTimeout(() => {
          document.getElementById('login-form').classList.remove('shake');
        }, 300);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>تسجيل الدخول</span><i class="fas fa-arrow-left"></i>';
      }
    });
  </script>
</body>
</html>
`;
