'use client';

import { useState, useEffect } from 'react';

import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import FormControlLabel from '@mui/material/FormControlLabel';

import { StudentLearningApi } from 'src/services/learning-student';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { useStudentSession } from './student-session';

// ----------------------------------------------------------------------

/**
 * Aceite dos Termos de Uso e da Política de Privacidade (LGPD) no primeiro acesso
 * do aluno/responsável e sempre que a versão mudar. Sem aceite, o conteúdo fica
 * atrás do diálogo (a API registra versão e data do aceite).
 */
export function StudentTermsGate({ children }: { children: React.ReactNode }) {
  const { me } = useStudentSession();
  const [version, setVersion] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!me) {
      setVersion(null);
      return;
    }
    StudentLearningApi.terms()
      .then((t) => setVersion(t.required ? t.version : null))
      .catch(() => setVersion(null));
  }, [me]);

  const accept = async () => {
    if (!version) return;
    setSaving(true);
    try {
      await StudentLearningApi.acceptTerms(version);
      setVersion(null);
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível registrar o aceite');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {children}
      <Dialog open={!!version} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Iconify icon="solar:shield-check-bold-duotone" width={28} sx={{ color: 'primary.main' }} />
            <span>Privacidade e regras de uso</span>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={1.5}>
            <Typography variant="body2">
              Para usar a área do aluno, leia e aceite os{' '}
              <a href="/termos" target="_blank" rel="noopener">
                Termos de Uso
              </a>{' '}
              e a{' '}
              <a href="/privacidade" target="_blank" rel="noopener">
                Política de Privacidade
              </a>
              . Em resumo:
            </Typography>
            <Typography component="ul" variant="body2" sx={{ pl: 2.5, m: 0, '& li': { mb: 0.5 } }}>
              <li>A escola usa seus dados só para o ensino: aulas, progresso, avaliações e certificado.</li>
              <li>Nos comentários, respeite colegas e professores. Ofensas e dados pessoais são bloqueados.</li>
              <li>O Tutor IA não recebe seu nome nem dados pessoais. Dados digitados na pergunta são mascarados.</li>
              <li>Você pode pedir acesso, correção ou exclusão dos seus dados à escola a qualquer momento.</li>
            </Typography>
            {me?.relation === 'guardian' && (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Como responsável, o aceite vale também para o aluno menor de idade vinculado a esta conta.
              </Typography>
            )}
            <FormControlLabel
              control={<Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} />}
              label="Li e aceito os Termos de Uso e a Política de Privacidade"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <LoadingButton variant="contained" disabled={!checked} loading={saving} onClick={accept}>
            Aceitar e continuar
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </>
  );
}
