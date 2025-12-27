import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createLead, getAllLeads } from "./db";
import { sendWelcomeEmail } from "./email";
import { getOutcome } from "@/data/outcomes";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().min(1, 'Email é obrigatório').refine(
            (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            { message: 'Email inválido' }
          ),
          whatsapp: z.string().optional(),
          trainingFrequency: z.string().optional(),
          satisfaction: z.string().optional(),
          mainObstacle: z.string().optional(),
          mainProblem: z.string().optional(),
          usedAppBefore: z.string().optional(),
          whyStoppedApp: z.string().optional(),
          mainGoal: z.string().optional(),
          topPriority: z.string().optional(),
          awareness: z.string().optional(),
          attractions: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Salvar lead no banco de dados
        await createLead(input);
        
        // Calcular desfecho personalizado baseado nas respostas
        // Converter attractions de string para array se necessário
        const formData = {
          ...input,
          attractions: typeof input.attractions === 'string' 
            ? input.attractions.split(',').map(s => s.trim()) 
            : input.attractions || [],
        };
        const outcome = getOutcome(formData);
        
        // Enviar email de boas-vindas automaticamente
        try {
          await sendWelcomeEmail({
            to: input.email,
            name: input.name,
            outcome,
          });
          console.log(`✅ Email enviado para ${input.email}`);
        } catch (error) {
          // Não bloquear o fluxo se o email falhar
          console.error(`⚠️ Erro ao enviar email para ${input.email}:`, error);
        }
        
        return { success: true };
      }),
    list: publicProcedure.query(async () => {
      return await getAllLeads();
    }),
  }),
});

export type AppRouter = typeof appRouter;
