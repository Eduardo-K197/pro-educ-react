'use client';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Accordion from '@mui/material/Accordion';
import Container from '@mui/material/Container';
import { keyframes } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { BrandLogo } from 'src/components/brand';
import { Iconify } from 'src/components/iconify';
import { SITE, SiteFooter } from 'src/components/site-footer';

import { FAQ } from './landing-faq';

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
    description: 'Mensalidades, boletos e Pix, régua de inadimplência, receitas e despesas sob controle.',
    color: '#00A76F',
  },
  {
    icon: 'solar:chat-round-dots-bold-duotone',
    name: 'ChatFlow',
    title: 'Atendimento pelo WhatsApp',
    description: 'CRM com central de atendimento, equipes, filas, campanhas e o histórico de cada família.',
    color: '#16A34A',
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
    description: 'Videoaulas, materiais, provas, ranking da turma, certificado e Tutor IA com fontes confiáveis.',
    color: '#E39200',
  },
  {
    icon: 'solar:graph-up-bold-duotone',
    name: 'Growth',
    title: 'Captação e retenção',
    description: 'Funil de matrículas, recuperação de oportunidades, conversão e retenção de alunos.',
    color: '#FF5630',
  },
];

const INTEGRATIONS: { icon: string; label: string; color?: string }[] = [
  { icon: 'logos:whatsapp-icon', label: 'WhatsApp' },
  { icon: 'simple-icons:googlegemini', label: 'Google Gemini', color: '#4285F4' },
  { icon: 'logos:claude-icon', label: 'Claude (Anthropic)' },
  { icon: 'logos:openai-icon', label: 'OpenAI' },
  { icon: 'simple-icons:pix', label: 'Pix', color: '#32BCAD' },
  { icon: 'logos:cloudflare-icon', label: 'Cloudflare' },
  { icon: 'logos:youtube-icon', label: 'YouTube' },
  { icon: 'logos:vimeo-icon', label: 'Vimeo' },
];

const STEPS = [
  { icon: 'solar:widget-add-bold-duotone', title: 'Escolha os módulos', text: 'Ative só o que a sua escola precisa: gestão, financeiro, WhatsApp, IA, EAD ou captação.' },
  { icon: 'solar:import-bold-duotone', title: 'Importe e configure', text: 'Cadastre alunos, turmas e cursos ou importe planilhas. Convide professores e equipe.' },
  { icon: 'solar:rocket-2-bold-duotone', title: 'Acompanhe em tempo real', text: 'Painel com matrículas, recebimentos, atendimentos e aprendizado na palma da mão.' },
];

const AUDIENCES = [
  { icon: 'solar:buildings-3-bold-duotone', title: 'Escolas', text: 'Educação infantil, fundamental e médio: secretaria, boletim, financeiro e comunicação com as famílias.' },
  { icon: 'solar:pen-new-square-bold-duotone', title: 'Cursos livres e técnicos', text: 'Turmas, matrículas recorrentes, cobrança automática e certificados em PDF.' },
  { icon: 'solar:monitor-smartphone-bold-duotone', title: 'EAD e híbrido', text: 'Videoaulas, provas on-line, área do aluno no celular e Tutor IA para tirar dúvidas.' },
];

const HIGHLIGHTS = [
  { icon: 'solar:shield-check-bold-duotone', label: 'Conforme a LGPD' },
  { icon: 'solar:smartphone-2-bold-duotone', label: 'Funciona no celular' },
  { icon: 'solar:buildings-2-bold-duotone', label: 'Multiescola' },
  { icon: 'solar:cloud-check-bold-duotone', label: '100% na nuvem' },
];

const NAV = [
  { label: 'Módulos', href: '#modulos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Integrações', href: '#integracoes' },
  { label: 'Perguntas', href: '#faq' },
  { label: 'Ajuda', href: '/ajuda' },
];

const float = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(0, -24px, 0) scale(1.06); }
`;

// ---------------------------------------------------------------- blocos

function SectionTitle({ id, overline, title, subtitle }: { id: string; overline: string; title: string; subtitle?: string }) {
  return (
    <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
      <Typography variant="overline" component="p" sx={{ color: 'primary.main' }}>
        {overline}
      </Typography>
      <Typography id={id} variant="h3" component="h2" sx={{ fontWeight: 800, mt: 1, letterSpacing: -0.5, fontSize: { xs: '1.75rem', md: '2.5rem' } }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 580, mx: 'auto', mt: 2 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

const KPIS = [
  { label: 'Alunos ativos', value: '1.248', delta: '+8%', color: 'primary.main' },
  { label: 'Recebido no mês', value: 'R$ 186 mil', delta: '+12%', color: 'success.main' },
  { label: 'Atendimentos hoje', value: '93', delta: '4 min', color: 'info.main' },
];
const BARS = [42, 58, 51, 70, 64, 82, 76, 90];

/** Prévia do produto feita só com caixas (sem imagem): leve e nítida em qualquer tela. */
function ProductPreview() {
  return (
    <Box
      aria-hidden
      sx={{
        mt: { xs: 7, md: 9 },
        mx: 'auto',
        maxWidth: 980,
        borderRadius: 3,
        p: { xs: 0.75, sm: 1.5 },
        bgcolor: (t) => `rgba(${t.vars.palette.grey['500Channel']} / 0.12)`,
        border: 1,
        borderColor: 'divider',
        boxShadow: '0 40px 80px -24px rgba(32, 101, 209, 0.35)',
      }}
    >
      <Box sx={{ borderRadius: 2, overflow: 'hidden', bgcolor: 'background.paper', border: 1, borderColor: 'divider', textAlign: 'left' }}>
        <Stack direction="row" spacing={0.75} sx={{ px: 2, py: 1.25, borderBottom: 1, borderColor: 'divider' }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />
          ))}
        </Stack>
        <Stack direction="row">
          <Stack spacing={1} sx={{ display: { xs: 'none', sm: 'flex' }, width: 170, p: 2, borderRight: 1, borderColor: 'divider' }}>
            {MODULES.map((m, i) => (
              <Stack key={m.name} direction="row" spacing={1} alignItems="center" sx={{ px: 1, py: 0.75, borderRadius: 1, ...(i === 0 && { bgcolor: 'primary.lighter' }) }}>
                <Iconify icon={m.icon} width={18} sx={{ color: m.color }} />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  {m.name}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Box sx={{ flex: 1, p: { xs: 1.25, sm: 2.5 }, minWidth: 0 }}>
            <Grid container spacing={1.25}>
              {KPIS.map((k) => (
                <Grid key={k.label} item xs={4}>
                  <Box sx={{ p: { xs: 1, sm: 1.5 }, borderRadius: 1.5, border: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: 'block', fontSize: { xs: 10, sm: 12 } }}>
                      {k.label}
                    </Typography>
                    <Typography noWrap sx={{ fontWeight: 800, fontSize: { xs: 13, sm: 18 } }}>
                      {k.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: k.color, fontWeight: 700 }}>
                      {k.delta}
                    </Typography>
                  </Box>
                </Grid>
              ))}
              <Grid item xs={12} md={7}>
                <Box sx={{ p: 1.5, borderRadius: 1.5, border: 1, borderColor: 'divider', height: 1 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Matrículas x recebimentos
                  </Typography>
                  <Stack direction="row" alignItems="flex-end" spacing={1} sx={{ height: 110, mt: 1 }}>
                    {BARS.map((h, i) => (
                      <Box
                        key={i}
                        sx={{
                          flex: 1,
                          height: `${h}%`,
                          borderRadius: '6px 6px 2px 2px',
                          background: (t) => `linear-gradient(180deg, ${t.vars.palette.primary.light}, ${t.vars.palette.primary.main})`,
                          opacity: 0.55 + i * 0.05,
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Stack spacing={1} sx={{ p: 1.5, borderRadius: 1.5, border: 1, borderColor: 'divider', height: 1 }}>
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <Iconify icon="solar:stars-bold" width={16} sx={{ color: '#8E33FF' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      Tutor IA
                    </Typography>
                  </Stack>
                  <Box sx={{ alignSelf: 'flex-end', px: 1.25, py: 0.75, borderRadius: 1.5, bgcolor: 'primary.lighter', maxWidth: '85%' }}>
                    <Typography variant="caption">O que é taxa de variação?</Typography>
                  </Box>
                  <Box sx={{ px: 1.25, py: 0.75, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
                    <Typography variant="caption">É quanto uma grandeza muda em relação a outra: Δy ÷ Δx…</Typography>
                  </Box>
                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'success.main' }}>
                    <Iconify icon="solar:shield-check-bold" width={14} />
                    <Typography variant="caption">Conferido na internet</Typography>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

function HeroBackground() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        '& .blob': {
          position: 'absolute',
          borderRadius: '50%',
          filter: 'blur(70px)',
          opacity: 0.4,
          animation: `${float} 14s ease-in-out infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        },
      }}
    >
      <Box className="blob" sx={{ width: { xs: 260, md: 420 }, height: { xs: 260, md: 420 }, top: -120, left: '6%', bgcolor: 'primary.light' }} />
      <Box className="blob" sx={{ width: { xs: 220, md: 360 }, height: { xs: 220, md: 360 }, top: 40, right: '4%', bgcolor: '#8E33FF', animationDelay: '-5s' }} />
      <Box className="blob" sx={{ width: 300, height: 300, top: 300, left: '38%', bgcolor: 'success.light', opacity: 0.22, animationDelay: '-9s' }} />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: (t) =>
            `linear-gradient(rgba(${t.vars.palette.grey['500Channel']} / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(${t.vars.palette.grey['500Channel']} / 0.08) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
        }}
      />
    </Box>
  );
}

// ---------------------------------------------------------------- página

export function LandingView() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default', overflowX: 'hidden' }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backdropFilter: 'saturate(180%) blur(12px)',
          bgcolor: (t) => `rgba(${t.vars.palette.background.defaultChannel} / 0.78)`,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ py: 1.25, display: 'flex', alignItems: 'center', gap: { xs: 1, md: 3 } }}>
          <Link component={RouterLink} href="/" underline="none" aria-label="ProEduc, página inicial" sx={{ display: 'flex', mr: 'auto' }}>
            <BrandLogo size={34} />
          </Link>
          <Stack component="nav" aria-label="Seções da página" direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} underline="none" color="text.secondary" variant="body2" sx={{ fontWeight: 600, '&:hover': { color: 'text.primary' } }}>
                {n.label}
              </Link>
            ))}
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
        <Box component="section" aria-labelledby="hero-title" sx={{ position: 'relative', pt: { xs: 8, md: 12 }, pb: { xs: 8, md: 10 } }}>
          <HeroBackground />
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <Chip
              color="primary"
              variant="soft"
              icon={<Iconify icon="solar:stars-bold" width={16} />}
              label="Novo: Tutor IA que pesquisa com fontes confiáveis"
              sx={{ mb: 3, fontWeight: 600, maxWidth: 1, height: 'auto', py: 0.5, '& .MuiChip-label': { whiteSpace: 'normal' } }}
            />
            <Typography
              id="hero-title"
              variant="h1"
              sx={{ fontWeight: 800, letterSpacing: { xs: -1, md: -2 }, fontSize: { xs: '2.2rem', sm: '3.25rem', md: '4.25rem' }, lineHeight: 1.05, maxWidth: 900, mx: 'auto' }}
            >
              Gestão escolar completa,{' '}
              <Box
                component="span"
                sx={{
                  background: (t) => `linear-gradient(90deg, ${t.vars.palette.primary.main}, #8E33FF 55%, ${t.vars.palette.success.main})`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                do financeiro à sala de aula
              </Box>
            </Typography>
            <Typography variant="h6" component="p" sx={{ fontWeight: 400, color: 'text.secondary', mt: 3, mx: 'auto', maxWidth: 660, fontSize: { xs: '1rem', md: '1.15rem' } }}>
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
                sx={{ px: 4, py: 1.5, bgcolor: 'background.paper' }}
              >
                Sou aluno
              </Button>
            </Stack>
            <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={{ xs: 2, sm: 4 }} sx={{ mt: 5 }}>
              {HIGHLIGHTS.map((h) => (
                <Stack key={h.label} direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
                  <Iconify icon={h.icon} width={20} sx={{ color: 'primary.main' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {h.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <ProductPreview />
          </Container>
        </Box>

        {/* Integrações */}
        <Box
          component="section"
          id="integracoes"
          aria-labelledby="integracoes-title"
          sx={{ py: { xs: 5, md: 6 }, borderTop: 1, borderBottom: 1, borderColor: 'divider', scrollMarginTop: 72 }}
        >
          <Container maxWidth="lg">
            <Typography id="integracoes-title" variant="subtitle2" component="h2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 3 }}>
              Integrado com as ferramentas que a sua escola já usa
            </Typography>
            <Stack direction="row" flexWrap="wrap" justifyContent="center" alignItems="center" gap={{ xs: 3, sm: 5 }}>
              {INTEGRATIONS.map((it) => (
                <Tooltip key={it.label} title={it.label}>
                  <Stack
                    role="img"
                    aria-label={it.label}
                    tabIndex={0}
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{
                      filter: 'grayscale(1)',
                      opacity: 0.7,
                      transition: 'filter .25s, opacity .25s',
                      '&:hover, &:focus-visible': { filter: 'none', opacity: 1 },
                    }}
                  >
                    <Iconify icon={it.icon} width={30} sx={it.color ? { color: it.color } : undefined} />
                    <Typography variant="subtitle2" component="span" sx={{ display: { xs: 'none', md: 'block' }, color: 'text.primary' }}>
                      {it.label}
                    </Typography>
                  </Stack>
                </Tooltip>
              ))}
            </Stack>
          </Container>
        </Box>

        {/* Módulos */}
        <Box component="section" id="modulos" aria-labelledby="modulos-title" sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 72 }}>
          <Container maxWidth="lg">
            <SectionTitle
              id="modulos-title"
              overline="Uma suíte, seis módulos"
              title="Tudo o que a sua escola precisa"
              subtitle="Ative só os módulos que fazem sentido hoje e cresça no seu ritmo. Tudo integrado, com os mesmos dados."
            />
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
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'transform .2s, box-shadow .2s, border-color .2s',
                      '&:hover': { transform: 'translateY(-4px)', boxShadow: `0 20px 40px -16px ${m.color}55`, borderColor: `${m.color}66` },
                      '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 3, bgcolor: m.color },
                      '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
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
                        background: `linear-gradient(135deg, ${m.color}29, ${m.color}0D)`,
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

        {/* Como funciona */}
        <Box component="section" id="como-funciona" aria-labelledby="como-title" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.neutral', scrollMarginTop: 72 }}>
          <Container maxWidth="lg">
            <SectionTitle id="como-title" overline="Como funciona" title="Comece em três passos" />
            <Grid container spacing={3}>
              {STEPS.map((s, i) => (
                <Grid key={s.title} item xs={12} md={4}>
                  <Stack spacing={2} sx={{ p: 3, height: 1, borderRadius: 3, bgcolor: 'background.paper', border: 1, borderColor: 'divider' }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          color: 'common.white',
                          bgcolor: 'primary.main',
                        }}
                      >
                        {i + 1}
                      </Box>
                      <Iconify icon={s.icon} width={28} sx={{ color: 'primary.main' }} />
                    </Stack>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                      {s.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {s.text}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Para quem */}
        <Box component="section" aria-labelledby="publico-title" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <SectionTitle id="publico-title" overline="Para quem é" title="Feito para quem ensina" subtitle="De uma unidade a uma rede inteira, presencial, híbrido ou 100% on-line." />
            <Grid container spacing={3}>
              {AUDIENCES.map((a) => (
                <Grid key={a.title} item xs={12} md={4}>
                  <Stack direction="row" spacing={2} sx={{ p: 3, height: 1, borderRadius: 3, border: 1, borderColor: 'divider' }}>
                    <Iconify icon={a.icon} width={40} sx={{ color: 'primary.main', flexShrink: 0 }} />
                    <Box>
                      <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {a.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {a.text}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* FAQ */}
        <Box component="section" id="faq" aria-labelledby="faq-title" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.neutral', scrollMarginTop: 72 }}>
          <Container maxWidth="md">
            <SectionTitle id="faq-title" overline="Perguntas frequentes" title="Ficou com alguma dúvida?" />
            {FAQ.map((f, i) => (
              <Accordion key={f.q} disableGutters defaultExpanded={i === 0} sx={{ mb: 1.5, borderRadius: '12px !important', '&::before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}>
                  <Typography variant="subtitle1" component="h3">
                    {f.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    {f.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Container>
        </Box>

        {/* CTA */}
        <Box component="section" aria-labelledby="cta-title" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Box
              sx={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 4,
                px: { xs: 3, md: 8 },
                py: { xs: 6, md: 9 },
                textAlign: 'center',
                color: 'common.white',
                background: (t) =>
                  `radial-gradient(80% 120% at 100% 0%, rgba(142, 51, 255, 0.85) 0%, transparent 55%), linear-gradient(135deg, ${t.vars.palette.primary.darker}, ${t.vars.palette.primary.dark})`,
              }}
            >
              <Typography id="cta-title" variant="h3" component="h2" sx={{ fontWeight: 800, letterSpacing: -0.5, fontSize: { xs: '1.75rem', md: '2.5rem' } }}>
                Pronto para simplificar a gestão da sua escola?
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 2, mb: 4, maxWidth: 560, mx: 'auto' }}>
                Entre no painel e acompanhe matrículas, financeiro, atendimento e aprendizado em tempo real.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center">
                <Button
                  size="large"
                  variant="contained"
                  component={RouterLink}
                  href={paths.auth.jwt.signIn}
                  sx={{ bgcolor: 'common.white', color: 'primary.darker', fontWeight: 700, px: 4, '&:hover': { bgcolor: 'grey.100' } }}
                >
                  Entrar no ProEduc
                </Button>
                <Button
                  size="large"
                  variant="outlined"
                  href={`mailto:${SITE.supportEmail}`}
                  sx={{ color: 'common.white', borderColor: 'rgba(255,255,255,0.6)', px: 4, '&:hover': { borderColor: 'common.white', bgcolor: 'rgba(255,255,255,0.08)' } }}
                >
                  Falar com a equipe
                </Button>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>

      <SiteFooter />
    </Box>
  );
}
