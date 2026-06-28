document.getElementById('supportForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const successMessage = document.getElementById('success1');
    successMessage.classList.add('show');
    this.reset();
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
});

document.getElementById('volunteerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const successMessage = document.getElementById('success2');
    successMessage.classList.add('show');
    this.reset();
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
});
// Configuración
const WHATSAPP_NUMBER = '593984883642';
const FOUNDATION_NAME = 'Fundación Shuk Nina P.A.S.';

// Función principal para enviar formularios a WhatsApp
function sendToWhatsApp(formId) {
    const form = document.getElementById(formId);
    const formData = new FormData(form);

    // Validar campos requeridos
    if (!validateForm(formId)) {
        showError('Por favor, completa todos los campos obligatorios.');
        return;
    }

    let message = '';

    if (formId === 'supportForm') {
        message = createSupportMessage();
    } else if (formId === 'volunteerForm') {
        message = createVolunteerMessage();
    }

    // Mostrar mensaje de éxito
    showSuccessMessage(formId);

    // Enviar a WhatsApp después de un pequeño delay
    setTimeout(() => {
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank');

        // Limpiar formulario después del envío
        form.reset();
        hideSuccessMessage(formId);
    }, 2000);
}

// Crear mensaje para solicitud de apoyo
function createSupportMessage() {
    const nombre = document.getElementById('nombre1').value;
    const email = document.getElementById('email1').value;
    const relacion = document.getElementById('relacion').value;
    const situacion = document.getElementById('situacion').value;
    const descripcion = document.getElementById('descripcion1').value;

    // Convertir valores a texto más amigable
    const relacionTexto = {
        'padre': 'Soy madre/padre/tutor',
        'educador': 'Soy educador/a',
        'afectado': 'Soy el/la afectado/a',
        'otro': 'Otro'
    };

    const situacionTexto = {
        'abuso_sexual': 'Abuso sexual infantil',
        'bullying': 'Acoso escolar (bullying)',
        'violencia_pares': 'Violencia entre pares',
        'recursos': 'Necesito recursos educativos'
    };

    const mensaje = `🆘 *SOLICITUD DE APOYO*
━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hola, me dirijo a ustedes desde el sitio web de ${FOUNDATION_NAME} para solicitar apoyo.

👤 *DATOS PERSONALES:*
• Nombre: ${nombre}
• Email: ${email}
• Mi relación con el caso: ${relacionTexto[relacion]}

🔸 *TIPO DE SITUACIÓN:*
${situacionTexto[situacion]}

📝 *DESCRIPCIÓN:*
${descripcion}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🕐 Enviado el: ${new Date().toLocaleString('es-EC')}

Por favor, me gustaría recibir orientación y apoyo de su equipo profesional. Agradezco mucho su atención y espero su pronta respuesta.

Saludos cordiales.`;

    return mensaje;
}

// Crear mensaje para voluntariado
function createVolunteerMessage() {
    const nombre = document.getElementById('nombre2').value;
    const email = document.getElementById('email2').value;
    const colaboracion = document.getElementById('colaboracion').value;
    const mensaje = document.getElementById('mensaje').value;

    const colaboracionTexto = {
        'donacion': 'Donación económica',
        'voluntariado': 'Voluntariado profesional',
        'difusion': 'Difusión en mi comunidad',
        'capacitacion': 'Capacitarme para prevenir'
    };

    const mensajeVoluntario = `🤝 *SOLICITUD DE VOLUNTARIADO*
━━━━━━━━━━━━━━━━━━━━━━━━━━━

¡Hola! Me comunico desde el sitio web de ${FOUNDATION_NAME} porque quiero ser parte de su noble causa.

👤 *MIS DATOS:*
• Nombre: ${nombre}
• Email: ${email}

💫 *QUIERO AYUDAR MEDIANTE:*
${colaboracionTexto[colaboracion]}

${mensaje ? `📋 *INFORMACIÓN ADICIONAL:*
${mensaje}` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🕐 Enviado el: ${new Date().toLocaleString('es-EC')}

Estoy muy motivado/a por contribuir con su importante trabajo de prevención del abuso sexual y agresión escolar. Me encantaría conocer más sobre cómo puedo colaborar.

¡Espero su respuesta!

Saludos cordiales.`;
    
    return mensajeVoluntario;
}

// Validación de formularios
function validateForm(formId) {
    const form = document.getElementById(formId);
    const requiredFields = form.querySelectorAll('[required]');
    
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            field.focus();
            field.style.borderColor = '#e74c3c';
            return false;
        } else {
            field.style.borderColor = '';
        }
    }
    
    // Validación específica de email
    const emailFields = form.querySelectorAll('input[type="email"]');
    for (let email of emailFields) {
        if (email.value && !isValidEmail(email.value)) {
            email.focus();
            email.style.borderColor = '#e74c3c';
            showError('Por favor, ingresa un email válido.');
            return false;
        }
    }
    
    return true;
}

// Validar formato de email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Mostrar mensaje de éxito
function showSuccessMessage(formId) {
    const successId = formId === 'supportForm' ? 'success1' : 'success2';
    const successElement = document.getElementById(successId);
    
    if (successElement) {
        successElement.style.display = 'block';
        successElement.style.opacity = '0';
        
        // Animación de aparición
        setTimeout(() => {
            successElement.style.transition = 'opacity 0.5s ease';
            successElement.style.opacity = '1';
        }, 100);
    }
}

// Ocultar mensaje de éxito
function hideSuccessMessage(formId) {
    const successId = formId === 'supportForm' ? 'success1' : 'success2';
    const successElement = document.getElementById(successId);
    
    if (successElement) {
        successElement.style.opacity = '0';
        setTimeout(() => {
            successElement.style.display = 'none';
        }, 500);
    }
}

// Mostrar mensaje de error
function showError(message) {
    // Crear elemento de error si no existe
    let errorElement = document.getElementById('error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = 'error-message';
        errorElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #e74c3c;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            font-family: 'Montserrat', sans-serif;
            font-weight: 500;
            max-width: 300px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        document.body.appendChild(errorElement);
    }
    
    errorElement.innerHTML = `<i class="fas fa-exclamation-triangle" style="margin-right: 8px;"></i>${message}`;
    errorElement.style.transform = 'translateX(0)';
    
    // Ocultar después de 4 segundos
    setTimeout(() => {
        errorElement.style.transform = 'translateX(100%)';
    }, 4000);
}

// Mejorar UX con validación en tiempo real
document.addEventListener('DOMContentLoaded', function() {
    // Validación en tiempo real para campos requeridos
    const allInputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    allInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#27ae60';
            } else {
                this.style.borderColor = '#e74c3c';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(231, 76, 60)') {
                this.style.borderColor = '';
            }
        });
    });
    
    // Validación específica para emails
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.style.borderColor = '#e74c3c';
            } else if (this.value) {
                this.style.borderColor = '#27ae60';
            }
        });
    });
});

// Función para prevenir envío múltiple
let isSubmitting = false;

// Reemplazar la función original para incluir prevención de envío múltiple
const originalSendToWhatsApp = sendToWhatsApp;
sendToWhatsApp = function(formId) {
    if (isSubmitting) {
        showError('Por favor espera, estamos procesando tu solicitud...');
        return;
    }
    
    isSubmitting = true;
    originalSendToWhatsApp(formId);
    
    // Resetear después de 3 segundos
    setTimeout(() => {
        isSubmitting = false;
    }, 3000);
};

// Añadir estilos CSS adicionales para mejorar la experiencia
const additionalStyles = `
<style>
.success-message {
    display: none;
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    padding: 15px;
    border-radius: 8px;
    margin: 15px 0;
    text-align: center;
    font-weight: 500;
    box-shadow: 0 4px 15px rgba(46, 204, 113, 0.3);
}

.success-message i {
    margin-right: 8px;
    font-size: 1.1em;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #3498db !important;
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
}

.form-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.form-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.btn:active {
    animation: pulse 0.3s ease;
}
</style>
`;

// Inyectar estilos adicionales
document.head.insertAdjacentHTML('beforeend', additionalStyles);