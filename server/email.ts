import { Resend } from 'resend';
import { ENV } from './_core/env';
import { Outcome } from '@/data/outcomes';

// Inicializar Resend apenas se API key estiver configurada
const resend = ENV.RESEND_API_KEY ? new Resend(ENV.RESEND_API_KEY) : null;

interface SendWelcomeEmailParams {
  to: string;
  name: string;
  outcome: Outcome;
}

/**
 * Envia email de boas-vindas personalizado para novo lead
 */
export async function sendWelcomeEmail({ to, name, outcome }: SendWelcomeEmailParams) {
  // Verificar se Resend está configurado
  if (!resend) {
    console.warn('⚠️ RESEND_API_KEY não configurada. Email não será enviado.');
    return { success: false, error: 'RESEND_API_KEY não configurada' };
  }
  
  try {
    const html = generateEmailHTML(name, outcome);
    
    const { data, error } = await resend.emails.send({
      from: ENV.FROM_EMAIL,
      to,
      subject: `${name}, seu plano de treino científico está pronto! 🎯`,
      html,
    });

    if (error) {
      console.error('❌ Erro ao enviar email:', error);
      return { success: false, error };
    }

    console.log('✅ Email enviado com sucesso:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error);
    return { success: false, error };
  }
}

/**
 * Gera HTML do email personalizado por desfecho
 */
function generateEmailHTML(name: string, outcome: Outcome): string {
  const checkoutUrl = 'https://pagamento.gymnamic.com/pt/produto/verao-r-990';
  const whatsappUrl = 'https://wa.me/5542999764056?text=Ol%C3%A1%2C%20quero%20entender%20melhor%20sobre%20o%20Gymnamic!';
  const learnMoreUrl = 'https://gymnamic.com.br/como-funciona/';

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Seu Plano de Treino Científico - Gymnamic</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        
        <!-- Container Principal -->
        <table role="presentation" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          
          <!-- Header com Gradiente -->
          <tr>
            <td style="background: linear-gradient(135deg, #FF6B35 0%, #FF8E53 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; line-height: 1.3;">
                ${name}, seu plano está pronto! 🎯
              </h1>
              <p style="margin: 12px 0 0 0; color: #ffffff; font-size: 16px; opacity: 0.95;">
                ${outcome.trainingName}
              </p>
            </td>
          </tr>
          
          <!-- Conteúdo -->
          <tr>
            <td style="padding: 40px 30px;">
              
              <!-- Enchantment -->
              <div style="margin-bottom: 24px;">
                <p style="margin: 0 0 16px 0; color: #1a1a1a; font-size: 16px; line-height: 1.6;">
                  ${outcome.enchantment.replace(/\n\n/g, '</p><p style="margin: 16px 0; color: #1a1a1a; font-size: 16px; line-height: 1.6;">')}
                </p>
              </div>
              
              <!-- Diagnóstico -->
              <div style="background-color: #FFF5F0; border-left: 4px solid #FF6B35; padding: 20px; margin: 24px 0; border-radius: 8px;">
                <h2 style="margin: 0 0 12px 0; color: #FF6B35; font-size: 18px; font-weight: 600;">
                  📊 O que identificamos
                </h2>
                <p style="margin: 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  ${outcome.diagnosis.replace(/\n\n/g, '</p><p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">')}
                </p>
              </div>
              
              <!-- Solução -->
              <div style="margin: 24px 0;">
                <h2 style="margin: 0 0 12px 0; color: #1a1a1a; font-size: 18px; font-weight: 600;">
                  ✨ Como o Gymnamic resolve isso
                </h2>
                <p style="margin: 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  ${outcome.solution.replace(/\n\n/g, '</p><p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">')}
                </p>
              </div>
              
              <!-- CTA Principal -->
              <div style="text-align: center; margin: 32px 0;">
                <a href="${checkoutUrl}" style="display: inline-block; background: linear-gradient(135deg, #FF6B35 0%, #FF8E53 100%); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 8px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);">
                  ${outcome.cta}
                </a>
                <p style="margin: 16px 0 0 0; color: #666666; font-size: 14px;">
                  ⏰ <strong>Oferta de lançamento:</strong> R$ 9,90/mês no plano anual
                </p>
              </div>
              
              <!-- Divider -->
              <div style="border-top: 1px solid #e5e5e5; margin: 32px 0;"></div>
              
              <!-- CTAs Secundários -->
              <div style="text-align: center;">
                <p style="margin: 0 0 16px 0; color: #4a4a4a; font-size: 15px;">
                  Quer entender melhor como funciona?
                </p>
                <div style="margin-bottom: 12px;">
                  <a href="${learnMoreUrl}" style="display: inline-block; color: #FF6B35; text-decoration: none; font-size: 15px; font-weight: 500; padding: 8px 16px; border: 2px solid #FF6B35; border-radius: 6px;">
                    📱 Ver como funciona
                  </a>
                </div>
                <div>
                  <a href="${whatsappUrl}" style="display: inline-block; color: #25D366; text-decoration: none; font-size: 15px; font-weight: 500; padding: 8px 16px; border: 2px solid #25D366; border-radius: 6px;">
                    💬 Tirar dúvidas no WhatsApp
                  </a>
                </div>
              </div>
              
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 24px 30px; text-align: center; border-top: 1px solid #e5e5e5;">
              <p style="margin: 0 0 8px 0; color: #666666; font-size: 13px;">
                <strong>Gymnamic</strong> - Treino científico que se adapta à sua rotina
              </p>
              <p style="margin: 0; color: #999999; font-size: 12px;">
                Você recebeu este email porque completou nosso diagnóstico de treino.
              </p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
