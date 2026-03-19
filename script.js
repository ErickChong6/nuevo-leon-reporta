// Nuevo León Reporta - JavaScript

// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar todas las funcionalidades
    initLoginForm();
    initRegistroForm();
    initReporteForm();
    initContactoForm();
    initPasswordToggle();
    initPasswordStrength();
    initImagePreview();
    initDataTables();
    initTooltips();
    initNavbarScroll();
    animateStats();
});

// ============================================
// FORMULARIO DE LOGIN
// ============================================
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar formulario
        if (!loginForm.checkValidity()) {
            e.stopPropagation();
            loginForm.classList.add('was-validated');
            return;
        }

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simulación de autenticación
        const usuarios = {
            'ciudadano@test.com': { password: '123456', rol: 'ciudadano', nombre: 'Juan Pérez' },
            'encargado@test.com': { password: '123456', rol: 'encargado', nombre: 'María García' },
            'admin@test.com': { password: '123456', rol: 'admin', nombre: 'Administrador' }
        };
        
        const usuario = usuarios[email];
        
        if (usuario && usuario.password === password) {
            // Guardar sesión simulada
            localStorage.setItem('usuario', JSON.stringify({
                email: email,
                nombre: usuario.nombre,
                rol: usuario.rol
            }));
            
            showToast('Inicio de sesión exitoso', 'success');
            
            // Redirigir según el rol
            setTimeout(() => {
                if (usuario.rol === 'admin') {
                    window.location.href = 'panel-admin.html';
                } else {
                    window.location.href = 'mis-reportes.html';
                }
            }, 1000);
        } else {
            document.getElementById('loginError').classList.remove('d-none');
        }
    });
}

// ============================================
// FORMULARIO DE REGISTRO
// ============================================
function initRegistroForm() {
    const registroForm = document.getElementById('registroForm');
    if (!registroForm) return;

    registroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!registroForm.checkValidity()) {
            e.stopPropagation();
            registroForm.classList.add('was-validated');
            return;
        }

        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validar que las contraseñas coincidan
        if (password !== confirmPassword) {
            document.getElementById('passwordMatchError').style.display = 'block';
            return;
        }
        
        // Simular registro exitoso
        document.getElementById('registroSuccess').classList.remove('d-none');
        document.getElementById('registroError').classList.add('d-none');
        
        showToast('Cuenta creada exitosamente', 'success');
        
        // Redirigir al login después de 2 segundos
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

// ============================================
// FORMULARIO DE REPORTE
// ============================================
function initReporteForm() {
    const reporteForm = document.getElementById('reporteForm');
    if (!reporteForm) return;

    reporteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!reporteForm.checkValidity()) {
            e.stopPropagation();
            reporteForm.classList.add('was-validated');
            return;
        }

        // Simular envío de reporte
        const submitBtn = reporteForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            document.getElementById('reporteSuccess').classList.remove('d-none');
            document.getElementById('reporteError').classList.add('d-none');
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            showToast('Reporte enviado exitosamente', 'success');
            
            // Redirigir a mis reportes después de 2 segundos
            setTimeout(() => {
                window.location.href = 'mis-reportes.html';
            }, 2000);
        }, 1500);
    });

    // Botón de guardar borrador
    const btnGuardarBorrador = document.getElementById('btnGuardarBorrador');
    if (btnGuardarBorrador) {
        btnGuardarBorrador.addEventListener('click', function() {
            showToast('Borrador guardado', 'info');
        });
    }

    // Botón de ubicación actual
    const btnUbicacionActual = document.getElementById('btnUbicacionActual');
    if (btnUbicacionActual) {
        btnUbicacionActual.addEventListener('click', function() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    function(position) {
                        document.getElementById('ubicacion').value = 
                            `Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`;
                        showToast('Ubicación obtenida', 'success');
                    },
                    function() {
                        showToast('No se pudo obtener la ubicación', 'error');
                    }
                );
            } else {
                showToast('Geolocalización no soportada', 'error');
            }
        });
    }
}

// ============================================
// FORMULARIO DE CONTACTO
// ============================================
function initContactoForm() {
    const contactoForm = document.getElementById('contactoForm');
    if (!contactoForm) return;

    contactoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!contactoForm.checkValidity()) {
            e.stopPropagation();
            contactoForm.classList.add('was-validated');
            return;
        }

        // Simular envío
        const submitBtn = contactoForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            document.getElementById('contactoSuccess').classList.remove('d-none');
            contactoForm.reset();
            contactoForm.classList.remove('was-validated');
            
            submitBtn.innerHTML = '<i class="bi bi-send me-2"></i>Enviar Mensaje';
            submitBtn.disabled = false;
            
            showToast('Mensaje enviado exitosamente', 'success');
        }, 1500);
    });
}

// ============================================
// TOGGLE PASSWORD VISIBILITY
// ============================================
function initPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', function() {
        const passwordInput = document.getElementById('password');
        const icon = this.querySelector('i');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        } else {
            passwordInput.type = 'password';
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    });
}

// ============================================
// PASSWORD STRENGTH METER
// ============================================
function initPasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthBar = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('passwordStrengthText');
    
    if (!passwordInput || !strengthBar) return;

    passwordInput.addEventListener('input', function() {
        const password = this.value;
        let strength = 0;
        
        if (password.length >= 8) strength += 25;
        if (password.match(/[a-z]/)) strength += 25;
        if (password.match(/[A-Z]/)) strength += 25;
        if (password.match(/[0-9]/)) strength += 25;
        
        strengthBar.style.width = strength + '%';
        
        if (strength <= 25) {
            strengthBar.className = 'progress-bar bg-danger';
            strengthText.textContent = 'Débil';
        } else if (strength <= 50) {
            strengthBar.className = 'progress-bar bg-warning';
            strengthText.textContent = 'Regular';
        } else if (strength <= 75) {
            strengthBar.className = 'progress-bar bg-info';
            strengthText.textContent = 'Buena';
        } else {
            strengthBar.className = 'progress-bar bg-success';
            strengthText.textContent = 'Fuerte';
        }
    });
}

// ============================================
// IMAGE PREVIEW
// ============================================
function initImagePreview() {
    const imagenInput = document.getElementById('imagen');
    const previewDiv = document.getElementById('imagenPreview');
    const previewImg = previewDiv?.querySelector('img');
    const removeBtn = document.getElementById('removeImagen');
    const dropZone = document.getElementById('dropZone');
    
    if (!imagenInput) return;

    // Input change
    imagenInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                previewDiv.classList.remove('d-none');
            };
            reader.readAsDataURL(file);
        }
    });

    // Remove image
    if (removeBtn) {
        removeBtn.addEventListener('click', function() {
            imagenInput.value = '';
            previewImg.src = '';
            previewDiv.classList.add('d-none');
        });
    }

    // Drag and drop
    if (dropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                dropZone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                dropZone.classList.remove('dragover');
            }, false);
        });

        dropZone.addEventListener('drop', function(e) {
            const dt = e.dataTransfer;
            const files = dt.files;
            
            if (files.length > 0) {
                imagenInput.files = files;
                const event = new Event('change');
                imagenInput.dispatchEvent(event);
            }
        });
    }
}

// ============================================
// DATATABLES
// ============================================
function initDataTables() {
    // Inicializar DataTable si existe
    if (typeof $ !== 'undefined' && $.fn.DataTable) {
        const tabla = $('#tablaReportes, #tablaAdmin, #tablaUsuarios');
        if (tabla.length > 0) {
            tabla.DataTable({
                language: {
                    url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/es-ES.json'
                },
                pageLength: 10,
                responsive: true
            });
        }
    }
}

// ============================================
// TOOLTIPS
// ============================================
function initTooltips() {
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow');
        } else {
            navbar.classList.remove('shadow');
        }
    });
}

// ============================================
// ANIMATE STATS
// ============================================
function animateStats() {
    const stats = document.querySelectorAll('[id^="stat-"]');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent.replace(/,/g, ''));
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current).toLocaleString();
            }
        }, 30);
    });
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    if (typeof bootstrap !== 'undefined') {
        const bsToast = new bootstrap.Toast(toast, { delay: 3000 });
        bsToast.show();
    }
    
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// ============================================
// FUNCIONES DE REPORTES
// ============================================
function verReporte(id) {
    // Simular carga de datos del reporte
    const modal = new bootstrap.Modal(document.getElementById('verReporteModal'));
    modal.show();
}

function editarReporte(id) {
    window.location.href = `crear-reporte.html?id=${id}&edit=true`;
}

function eliminarReporte(id) {
    const modal = new bootstrap.Modal(document.getElementById('eliminarModal'));
    modal.show();
    
    document.getElementById('btnConfirmarEliminar').onclick = function() {
        // Simular eliminación
        showToast('Reporte eliminado', 'success');
        modal.hide();
        
        // Eliminar fila de la tabla
        const fila = document.querySelector(`tr[data-id="${id}"]`);
        if (fila) {
            fila.remove();
        }
    };
}

function cambiarEstado(select) {
    const nuevoEstado = select.value;
    const estados = {
        'pendiente': 'bg-warning',
        'proceso': 'bg-info',
        'resuelto': 'bg-success'
    };
    
    // Actualizar clase del badge
    select.className = `form-select form-select-sm estado-select ${estados[nuevoEstado] || ''}`;
    
    showToast(`Estado cambiado a: ${nuevoEstado}`, 'success');
}

function exportarReportes() {
    showToast('Exportando reportes...', 'info');
    
    setTimeout(() => {
        showToast('Reportes exportados exitosamente', 'success');
    }, 1500);
}

// ============================================
// UTILIDADES
// ============================================
function formatDate(date) {
    return new Date(date).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
    }).format(amount);
}

// Verificar si hay usuario logueado
function checkAuth() {
    const usuario = localStorage.getItem('usuario');
    if (!usuario) {
        // Redirigir a login si es necesario
        // window.location.href = 'login.html';
    }
    return usuario ? JSON.parse(usuario) : null;
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('usuario');
    window.location.href = 'index.html';
}
