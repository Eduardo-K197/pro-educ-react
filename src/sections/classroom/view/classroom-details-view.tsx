'use client';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useIsTeacher } from 'src/hooks/use-is-teacher';

import { financialSituation, FINANCIAL_SITUATIONS, financialSituationInfo } from 'src/utils/financial-situation';

import { DashboardContent } from 'src/layouts/dashboard';
import { ClassroomService } from 'src/services/classroom';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

const fmtDate = (value?: string | null) => {
  const d = value ? String(value).slice(0, 10) : '';
  return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d.split('-').reverse().join('/') : '-';
};

const whatsappHref = (phone?: string | null) => {
  const digits = String(phone ?? '').replace(/\D/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits.length <= 11 ? `55${digits}` : digits}`;
};

function SituationPill({ id }: { id: ReturnType<typeof financialSituation> }) {
  const info = financialSituationInfo(id);
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 1.25,
        py: 0.25,
        borderRadius: 99,
        bgcolor: info.bg,
        color: info.fg,
        typography: 'caption',
        fontWeight: 700,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      {info.label}
    </Box>
  );
}

// ----------------------------------------------------------------------

type Props = { id: string };

export function ClassroomDetailsView({ id }: Props) {
  const isTeacher = useIsTeacher();
  const [classroom, setClassroom] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ClassroomService.getById(id)
      .then(setClassroom)
      .catch(() => toast.error('Erro ao carregar turma'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <DashboardContent>
        <Stack alignItems="center" justifyContent="center" sx={{ minHeight: '50vh' }}>
          <CircularProgress />
        </Stack>
      </DashboardContent>
    );
  }

  if (!classroom) return null;

  const students: any[] = (classroom.subscriptions ?? [])
    .filter((subscription: any) => subscription.student)
    .map((subscription: any) => ({
      ...subscription.student,
      subscriptionStartAt: subscription.startAt ?? null,
      subscriptionEndAt: subscription.endAt ?? null,
      situation: financialSituation(subscription.overdueInstallments, subscription.openInstallments),
    }));
  const teachers: any[] = classroom.teachers ?? [];
  const classes: any[] = classroom.classes ?? [];
  const vagas = classroom.maxStudentCount != null
    ? classroom.maxStudentCount - students.length
    : null;

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading={classroom.name}
        links={[
          { name: 'Painel', href: paths.dashboard.root },
          { name: 'Turmas', href: paths.dashboard.classrooms.root },
          { name: classroom.name },
        ]}
        action={
          !isTeacher && <Button
            component={RouterLink}
            href={paths.dashboard.classrooms.edit(id)}
            variant="contained"
            startIcon={<Iconify icon="solar:pen-bold" />}
          >
            Editar
          </Button>
        }
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Grid container spacing={3}>
        {/* Resumo */}
        <Grid xs={12} md={4}>
          <Card sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography variant="h6">Informações da turma</Typography>
              <Divider />

              {classroom.course && (
                <Stack spacing={0.5}>
                  <Typography variant="caption" color="text.secondary">Curso</Typography>
                  <Chip label={classroom.course.name} size="small" color="primary" sx={{ alignSelf: 'flex-start' }} />
                </Stack>
              )}

              <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
                <Stack spacing={0.5} alignItems="center" sx={{ p: 1.5, borderRadius: 1, bgcolor: 'background.neutral' }}>
                  <Typography variant="h4">{students.length}</Typography>
                  <Typography variant="caption" color="text.secondary">Alunos</Typography>
                </Stack>

                <Stack spacing={0.5} alignItems="center" sx={{ p: 1.5, borderRadius: 1, bgcolor: 'background.neutral' }}>
                  <Typography variant="h4">{teachers.length}</Typography>
                  <Typography variant="caption" color="text.secondary">Professores</Typography>
                </Stack>

                <Stack spacing={0.5} alignItems="center" sx={{ p: 1.5, borderRadius: 1, bgcolor: 'background.neutral' }}>
                  <Typography variant="h4">{classes.length}</Typography>
                  <Typography variant="caption" color="text.secondary">Aulas</Typography>
                </Stack>

                {classroom.maxStudentCount != null && (
                  <Stack spacing={0.5} alignItems="center" sx={{ p: 1.5, borderRadius: 1, bgcolor: vagas! > 0 ? 'success.lighter' : 'error.lighter' }}>
                    <Typography variant="h4" color={vagas! > 0 ? 'success.dark' : 'error.dark'}>
                      {vagas! > 0 ? vagas : 'Lotada'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">Vagas</Typography>
                  </Stack>
                )}
              </Box>

              {teachers.length > 0 && (
                <>
                  <Divider />
                  <Stack spacing={1}>
                    <Typography variant="subtitle2">Professores</Typography>
                    {teachers.map((t: any) => (
                      <Stack key={t.id} direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 28, height: 28, fontSize: 12 }}>
                          {t.name?.charAt(0)?.toUpperCase()}
                        </Avatar>
                        <Typography variant="body2">{t.name}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </>
              )}
            </Stack>
          </Card>

          {!isTeacher && (
            <Card sx={{ p: 3, mt: 3 }}>
              <Typography variant="subtitle1" sx={{ mb: 2 }}>
                Legenda de situação financeira
              </Typography>
              <Stack spacing={1.5}>
                {FINANCIAL_SITUATIONS.map((s) => (
                  <Stack key={s.id} direction="row" spacing={1.5} alignItems="flex-start">
                    <Box sx={{ width: 12, height: 12, mt: 0.5, borderRadius: '50%', bgcolor: s.dot, flexShrink: 0 }} />
                    <Stack>
                      <Typography variant="body2" fontWeight={600}>{s.label}</Typography>
                      <Typography variant="caption" color="text.secondary">{s.hint}</Typography>
                    </Stack>
                  </Stack>
                ))}
              </Stack>
            </Card>
          )}
        </Grid>

        {/* Alunos matriculados */}
        <Grid xs={12} md={8}>
          <Card>
            <Stack sx={{ p: 3, pb: 1 }}>
              <Typography variant="h6">
                Alunos matriculados{' '}
                <Typography component="span" variant="body2" color="text.secondary">
                  ({students.length})
                </Typography>
              </Typography>
            </Stack>

            {students.length === 0 ? (
              <Stack alignItems="center" sx={{ py: 5 }}>
                <Iconify icon="solar:users-group-rounded-bold" width={48} sx={{ color: 'text.disabled', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Nenhum aluno matriculado
                </Typography>
              </Stack>
            ) : (
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Aluno</TableCell>
                      <TableCell>Telefone</TableCell>
                      <TableCell>Data de início</TableCell>
                      <TableCell>Data de término</TableCell>
                      {!isTeacher && <TableCell>Situação financeira</TableCell>}
                      {!isTeacher && <TableCell align="right">Ação</TableCell>}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {students.map((student: any) => (
                      <TableRow key={student.id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, fontSize: 13 }}>
                              {student.name?.charAt(0)?.toUpperCase()}
                            </Avatar>
                            {!isTeacher && (
                              <Box
                                title={financialSituationInfo(student.situation).label}
                                sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: financialSituationInfo(student.situation).dot, flexShrink: 0 }}
                              />
                            )}
                            <Typography variant="body2" fontWeight={600}>
                              {student.name}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          {whatsappHref(student.phoneNumber) ? (
                            <Button
                              size="small"
                              color="inherit"
                              href={whatsappHref(student.phoneNumber)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              startIcon={<Iconify icon="logos:whatsapp-icon" width={16} />}
                              sx={{ fontWeight: 400, whiteSpace: 'nowrap' }}
                            >
                              {student.phoneNumber}
                            </Button>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              {student.phoneNumber || '-'}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {fmtDate(student.subscriptionStartAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {fmtDate(student.subscriptionEndAt)}
                          </Typography>
                        </TableCell>
                        {!isTeacher && (
                          <>
                        <TableCell>
                          <SituationPill id={student.situation} />
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            component={RouterLink}
                            href={paths.dashboard.students.details(String(student.id))}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Ver aluno
                          </Button>
                        </TableCell>
                          </>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
