import { FormData } from '@/types/form';

/**
 * Envia os dados do formulário para o Google Sheets via Apps Script webhook
 */
export async function sendToGoogleSheets(formData: FormData): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn('Google Sheets webhook URL not configured. Skipping data submission.');
    return { success: false, error: 'Webhook URL not configured' };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        trainingFrequency: formData.trainingFrequency,
        satisfaction: formData.satisfaction,
        mainObstacle: formData.mainObstacle,
        mainProblem: formData.mainProblem,
        usedAppBefore: formData.usedAppBefore,
        whyStoppedApp: formData.whyStoppedApp,
        mainGoal: formData.mainGoal,
        topPriority: formData.topPriority,
        awareness: formData.awareness,
        attractions: formData.attractions,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Lead salvo no Google Sheets com sucesso!');
      return { success: true };
    } else {
      console.error('❌ Erro ao salvar lead no Google Sheets:', result.error);
      return { success: false, error: result.error };
    }
  } catch (error) {
    console.error('❌ Erro na requisição ao Google Sheets:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}
