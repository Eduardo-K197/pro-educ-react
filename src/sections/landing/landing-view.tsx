'use client';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { SiteFooter } from 'src/components/site-footer';

// ----------------------------------------------------------------------

const MODULES = [
  {
    icon: 'solar:square-academic-cap-bold-duotone',
    name: 'Gestão',
    title: 'Gestão escolar',
    description: 'Alunos, professores, matrículas, cursos, turmas, frequência, notas, boletim e certificados em um só lugar.',
    color: '#2065D1',
  },
  {
    icon: 'solar:wallet-money-bold-duotone',
    name: 'Finance',
    title: 'Financeiro escolar',
    description: 'Mensalidades, boletos e Pix (Asaas, Cora e Sicredi), inadimplência, receitas e despesas sob controle.',
    color: '#00A76F',
  },
  {
    icon: 'solar:chat-round-dots-bold-duotone',
    name: 'ChatFlow',
    title: 'Atendimento pelo WhatsApp',
    description: 'CRM com central de atendimento, equipes, filas, campanhas e histórico de cada família.',
    color: '#22C55E',
  },
  {
    icon: 'solar:stars-bold-duotone',
    name: 'Intelligence',
    title: 'Inteligência artificial',
    description: 'Agentes de IA treinados com os processos da sua escola para atender, resumir e orientar 24 horas.',
    color: '#8E33FF',
  },
  {
    icon: 'solar:play-circle-bold-duotone',
    name: 'Learning',
    title: 'EAD e área do aluno',
    description: 'Videoaulas, materiais, provas, ranking da turma, certificado e Tutor IA que pesquisa com fontes confiáveis.',
    color: '#FFAB00',
  },
  {
    icon: 'solar:graph-up-bold-duotone',
    name: 'Growth',
    title: 'Captação e retenção',
    description: 'Funil de matrículas, recuperação de oportunidades, conversão e retenção de alunos.',
    color: '#FF5630',
  },
];

const HIGHLIGHTS = [
  { icon: 'solar:shield-check-bold-duotone', label: 'Conforme a LGPD' },
  { icon: 'solar:smartphone-2-bold-duotone', label: 'Funciona no celular' },
  { icon: 'solar:buildings-2-bold-duotone', label: 'Multiescola' },
  { icon: 'solar:cloud-check-bold-duotone', label: '100% na nuvem' },
];

export function LandingView() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backdropFilter: 'blur(10px)',
          bgcolor: (t) => `rgba(${t.vars.palette.background.defaultChannel} / 0.8)`,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ py: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flex: 1 }}>
            <Box component="img" src="/logo/logo-single.svg" alt="Logotipo ProEduc" width={34} height={34} />
            <Typography variant="h6" component="span" sx={{ fontWeight: 800 }}>
              ProEduc
            </Typography>
          </Stack>
          <Button component={RouterLink} href={paths.student.signIn} color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
            Área do aluno
          </Button>
          <Button variant="contained" component={RouterLink} href={paths.auth.jwt.signIn} startIcon={<Iconify icon="solar:login-3-bold-duotone" />}>
            Entrar
          </Button>
        </Container>
      </Box>

      <Box component="main" sx={{ flex: 1 }}>
        {/* Hero */}
        <Box
          component="section"
          aria-labelledby="hero-title"
          sx={{
            position: 'relative',
            overflow: 'hidden',
            py: { xs: 9, md: 14 },
            background: (t) =>
              `radial-gradient(70% 60% at 50% 0%, rgba(${t.vars.palette.primary.mainChannel} / 0.18), transparent 70%), radial-gradient(40% 40% at 90% 30%, rgba(${t.vars.palette.secondary.mainChannel} / 0.12), transparent 70%)`,
          }}
        >
          <Container maxWidth="md" sx={{ textAlign: 'center' }}>
            <Chip
              color="primary"
              variant="soft"
              icon={<Iconify icon="solar:stars-bold" width={16} />}
              label="Agora com Tutor IA para os alunos"
              sx={{ mb: 3, fontWeight: 600 }}
            />
            <Typography
              id="hero-title"
              variant="h1"
              sx={{ fontWeight: 800, letterSpacing: -1, fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' }, lineHeight: 1.1 }}
            >
              Gestão escolar completa,{' '}
              <Box
                component="span"
                sx={{
                  background: (t) => `linear-gradient(90deg, ${t.vars.palette.primary.main}, ${t.vars.palette.secondary.main})`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                do financeiro à sala de aula
              </Box>
            </Typography>
            <Typography variant="h6" component="p" sx={{ fontWeight: 400, color: 'text.secondary', mt: 3, mx: 'auto', maxWidth: 640 }}>
              Alunos, turmas, notas, mensalidades, atendimento pelo WhatsApp, EAD e inteligência artificial em uma única plataforma, feita para escolas, cursos e faculdades.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center" sx={{ mt: 5 }}>
              <Button
                size="large"
                variant="contained"
                component={RouterLink}
                href={paths.auth.jwt.signIn}
                endIcon={<Iconify icon="eva:arrow-forward-fill" />}
                sx={{ px: 4, py: 1.5 }}
              >
                Acessar o painel da escola
              </Button>
              <Button
                size="large"
                variant="outlined"
                color="inherit"
                component={RouterLink}
                href={paths.student.signIn}
                startIcon={<Iconify icon="solar:user-rounded-bold-duotone" />}
                sx={{ px: 4, py: 1.5 }}
              >
                Sou aluno
              </Button>
            </Stack>
            <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={{ xs: 2, sm: 4 }} sx={{ mt: 6 }}>
              {HIGHLIGHTS.map((h) => (
                <Stack key={h.label} direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
                  <Iconify icon={h.icon} width={22} sx={{ color: 'primary.main' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {h.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Container>
        </Box>

        {/* Módulos */}
        <Box component="section" aria-labelledby="modulos-title" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Typography variant="overline" component="p" sx={{ color: 'primary.main', textAlign: 'center' }}>
              Uma suíte, seis módulos
            </Typography>
            <Typography id="modulos-title" variant="h3" component="h2" sx={{ fontWeight: 800, textAlign: 'center', mt: 1 }}>
              Tudo o que a sua escola precisa
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', textAlign: 'center', maxWidth: 560, mx: 'auto', mt: 2, mb: 7 }}>
              Ative só os módulos que fazem sentido hoje e cresça no seu ritmo. Tudo integrado, com os mesmos dados.
            </Typography>

            <Grid container spacing={3}>
              {MODULES.map((m) => (
                <Grid key={m.name} item xs={12} sm={6} md={4}>
                  <Card
                    component="article"
                    sx={{
                      p: 3,
                      height: '100%',
                      borderRadius: 3,
                      border: 1,
                      borderColor: 'divider',
                      boxShadow: 'none',
                      transition: 'transform .2s, box-shadow .2s',
                      '&:hover': { transform: 'translateY(-4px)', boxShadow: (t) => t.shadows[8] },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: `${m.color}1F`,
                        mb: 2.5,
                      }}
                    >
                      <Iconify icon={m.icon} width={30} sx={{ color: m.color }} />
                    </Box>
                    <Typography variant="overline" component="p" sx={{ color: m.color }}>
                      ProEduc {m.name}
                    </Typography>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
                      {m.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {m.description}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* CTA */}
        <Box component="section" aria-labelledby="cta-title" sx={{ pb: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Box
              sx={{
                borderRadius: 4,
                px: { xs: 3, md: 8 },
                py: { xs: 6, md: 8 },
                textAlign: 'center',
                color: 'common.white',
                background: (t) => `linear-gradient(135deg, ${t.vars.palette.primary.dark}, ${t.vars.palette.primary.main})`,
              }}
            >
              <Typography id="cta-title" variant="h3" component="h2" sx={{ fontWeight: 800 }}>
                Pronto para simplificar a gestão da sua escola?
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.85, mt: 2, mb: 4, maxWidth: 560, mx: 'auto' }}>
                Entre no painel e acompanhe matrículas, financeiro, atendimento e aprendizado em tempo real.
              </Typography>
              <Button
                size="large"
                variant="contained"
                component={RouterLink}
                href={paths.auth.jwt.signIn}
                sx={{ bgcolor: 'common.white', color: 'primary.dark', fontWeight: 700, px: 4, '&:hover': { bgcolor: 'grey.100' } }}
              >
                Entrar no ProEduc
              </Button>
            </Box>
          </Container>
        </Box>
      </Box>

      <SiteFooter />
    </Box>
  );
}
