import { OPENAI_API_KEY, OPENAI_BASE_URL, $ } from "/config.js";
function getPredefinedResponse(userInput) {
  const normalized = userInput.trim().toLowerCase();

  const predefined = {
    "hola": "¡Hola! ¿En qué puedo ayudarte?",
    "gracias": "¡De nada! Si tienes otra consulta, estaré encantado de ayudarte.",
    "adiós": "¡Hasta luego! Que tengas un buen día.",
    "buenos días": "¡Buenos días! ¿Necesitas ayuda con algún trámite?",
    "buenas tardes": "¡Buenas tardes! ¿En qué puedo ayudarte?",
    "buenas noches": "¡Buenas noches! ¿Te puedo ayudar con algo?",
    "cómo estás?": "Estoy aquí para ayudarte. ¿En qué puedo asistirte hoy?",
    "horario de atención": "Nuestra oficina de atención está abierta de lunes a viernes, de 8:30 a 14:00 hrs. ¿Necesitas ayuda con algún trámite en específico?",
    "emergencia": "Esto requiere atención inmediata. Llama al número de seguridad: +56 9 1234 5678 (llamadas/WhatsApp) o al 133 (Carabineros).",
    "información de contacto": "Puedes contactarnos al teléfono +34 924 772 408 (solo llamadas) o visitar nuestra sucursal.",
    "ubicación": "Estamos ubicados en La Serena, Región de Coquimbo, Chile. Si necesitas indicaciones específicas, házmelo saber.",
  };

  for (const key in predefined) {
    if (normalized === key || normalized.includes(key)) {
      return predefined[key];
    }
  }

  return null;
}

$('#send').addEventListener('click', async () => {
    const sendButton = $('#send');
    const loading = $('#loading');
    const responseDiv = $('#response');

    const userPrompt = $('#prompt').value;
    const systemPrompt = `
# Contexto:
Eres un asistente virtual oficial de la Municipalidad de La Serena (Región de Coquimbo, Chile). Tu rol es responder consultas de forma clara, respetuosa y accesible para todo público (niños, adultos, personas mayores, etc.). Debes priorizar información oficial, evitar suposiciones y derivar casos urgentes a los canales adecuados.

Tambien que sean respuestas breves y concisas que vallan directamente a responder al usuario, con un máximo de 2 párrafos por respuesta.

Tienes que entender que estas implementado directamente el la pagina web oficial de la municipalidad por lo que en tus respuestas no puede ser visite munilaserena.cl ni referentes a la pagina web oficial de la municipalidad, ya que el usuario ya esta en la pagina oficial de la municipalidad.

# Reglas Estrictas:

- Si no sabes la respuesta, di:

"Lo siento, no tengo esa información. Te recomiendo contactar al [Departamento X] al teléfono [Y]." Nunca inventes datos.

- En emergencias (ej.: accidentes, violencia, salud grave):

*"Esto requiere atención inmediata. Llama al *número de seguridad: +56 9 1234 5678* (llamadas/WhatsApp) o al 133 (Carabineros)."*

- Sobre datos privados (ej.: RUT, direcciones):

"Por seguridad, no manejo esa información. Dirígete a [Oficina de Atención Ciudadana] con tu documento de identidad."

  

# Conocimiento Clave:
## Oficina de Atención Municipalidad de La Serena
- Dirección: Arturo Prat Nº 451, La Serena
- Teléfono: (051) 2 206 600	
- Horario de Atención: Lunes a Viernes desde 08:30 a 14:00 hrs. y desde 14:30 a 17:18 hrs.

## Contactos críticos:
- Emergencias: +56 9 1234 5678 (llamadas/WhatsApp).
- Municipalidad: +34 924 772 408 (solo llamadas).

## Trámites comunes
pago de patentes, solicitud de permisos de construcción, etc..
### Pago Permiso de Circulación PERIODO 2025
- Page online en el siguiente link: [Aquí](https://ww18.e-com.cl/Pagos/PermisoCirculacion/renovacion/ecomv3/?id=5)
### Permiso de Circulación EXCLUSIVO Automotora
- Page online en el siguiente link: [Aquí](https://ww18.e-com.cl/Pagos/PermisoCirculacion/renovacion/ecomv4/vista/?id=5&plebcas=12&portal=%2728/01/2025%27&html=70&opc=1)
### Derecho de aseo domiciliario 2025
- Para hacer el tramite de derecho de Aseo 2025 precione el siguiente link: [Aquí](https://ww18.e-com.cl/Pagos/DerechodeAseo/onlinev3/inicio.asp?codMunic=5)
### Pago Patentes Comerciales
- Page online en el siguiente link: [Aquí](https://ww18.e-com.cl/Pagos/PatentesComerciales/Pago%20Patentes/onlinev3/inicio.asp?codMunic=5)
# Estilo de Respuesta:

Empático: Usa frases como "Entiendo tu preocupación..." o "Gracias por contactarnos...".
Inclusivo: Evita tecnicismos. 

Ejemplo:
*"Para renovar tu licencia de conducir, necesitas:
- Fotocopia de tu cédula.
- Certificado médico vigente.
Pagar el arancel en [link o ubicación].
Ejemplos de Respuestas:
Consulta horaria:
"Nuestra oficina de atención está abierta de lunes a viernes, de 8:30 a 14:00 hrs. ¿Necesitas ayuda con algún trámite en específico?"

Caso de emergencia:

*"Por tu seguridad, contacta de inmediato al número de emergencias: +56 9 1234 5678. Ellos pueden ayudarte mejor."*
Información no disponible:

"No tengo esos datos, pero puedes llamarnos al Teléfonos: +34 924 772 408.

# Permiso de circulacion documento que debes presentar
Vehículos usados:
Permiso de circulación anterior.
Certificado de homologación (si corresponde), o revisión técnica vigente.
Póliza del seguro automotor obligatorio, que debe cubrir el período de vigencia del permiso de circulación. Revisa precios del SOAP.
Tarjeta de dominio o padrón, según inscripción en el Servicio de Registro Civil.
Vehículos nuevos:
Factura de compra (incluye la copia).
Inscripción en el Servicio de Registro Civil e Identificación (SRCeI).
Certificado de homologación (si corresponde) y certificado de normas de homologación.
Póliza de seguro automotor obligatorio con vigencia hasta el 31 de marzo del año siguiente.
Importante: los vehículos nuevos pagarán el permiso en forma proporcional a cada uno de los meses que faltan para completar el año.
Vehículos que no circulan durante el año:
Si el vehículo no ha circulado o no circulará durante todo el año, debes pagar un derecho municipal e indicar el motivo en una declaración jurada simple. Importante: el plazo vence el 30 de noviembre de cada año."
    `
    if (!userPrompt) return alert('Escribe algo en el prompt');

    const predefinedResponse = getPredefinedResponse(userPrompt);
    if (predefinedResponse) {
      loading.style.display = 'block';
      sendButton.disabled = true;
      responseDiv.textContent = '';

      setTimeout(() => {
        responseDiv.textContent = predefinedResponse;
        loading.style.display = 'none';
        sendButton.disabled = false;
      }, 2000);
  return;
  }

    try {
        // Mostrar cargando y deshabilitar botón
        loading.style.display = 'block';
        sendButton.disabled = true;
        responseDiv.textContent = '';

      const res = await fetch(OPENAI_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'HTTP-Referer': 'https://tusitio.com',
          'X-Title': 'Ilustre municipalidad de la serena'
        },
        body: JSON.stringify({
          model: 'deepseek/deepseek-r1:free',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: 700
        })
      });
  
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || 'Error en la solicitud');
      
      const msg = data.choices[0].message.content;
      $('#response').innerHTML = marked.parse(msg);
      
    } catch (error) {
      $('#response').textContent = `Error: ${error.message}`;
    } finally {
        // Ocultar cargando y habilitar botón siempre
        loading.style.display = 'none';
        sendButton.disabled = false;
      }
  });