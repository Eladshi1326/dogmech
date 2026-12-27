import { Box, LinearProgress, Stack, Typography } from '@mui/material';
import type { Breed } from '../data/breeds';

const formatHours = (hours: number): string => {
  if (hours === 0.5) return 'כחצי שעה';
  if (hours === 0.75) return 'כ-45 דקות';
  if (hours === 1) return 'כשעה';
  if (hours === 1.5) return 'כשעה וחצי';
  if (hours === 2) return 'כשעתיים';
  if (hours === 2.5) return 'כשעתיים וחצי';
  return `כ-${hours} שעות`;
};

const TRAITS: { label: string; value: (b: Breed) => number }[] = [
  { label: 'מסתדר עם ילדים', value: (b) => b.kidFriendly },
  { label: 'מסתדר עם כלבים אחרים', value: (b) => b.goodWithDogs },
  { label: 'קלות אילוף', value: (b) => b.trainability },
  { label: 'מתאים לבעלים מתחילים', value: (b) => b.noviceFriendly },
  { label: 'צורך במרחב', value: (b) => b.spaceNeed },
  { label: 'נטייה לנבוח', value: (b) => b.barking },
  { label: 'נשירת שיער', value: (b) => b.shedding },
];

/** Practical notes derived from the breed's own attributes. */
const buildNotes = (b: Breed): string[] => {
  const notes = [
    `צריך ${formatHours(b.exerciseHoursPerDay)} של פעילות ביום.`,
  ];
  if (b.spaceNeed <= 2) notes.push('יכול להסתדר היטב גם בדירה.');
  else if (b.spaceNeed >= 4) notes.push('עדיף לו בית עם מרחב או חצר.');
  if (b.groomingEffort >= 4) notes.push('הפרווה דורשת טיפוח קבוע.');
  if (b.barking >= 4) notes.push('נוטה לנבוח, כדאי לקחת בחשבון אם יש שכנים קרובים.');
  if (b.noviceFriendly <= 2) notes.push('מתאים יותר למי שכבר גידל כלבים.');
  if (b.goodWithDogs <= 2) notes.push('היכרות עם כלבים אחרים דורשת הדרגה וסבלנות.');
  if (b.hypoallergenic)
    notes.push(
      'נחשב היפואלרגני, אבל אין כלב שמתאים לכל אלרגי. כדאי לבלות איתו זמן לפני שמחליטים.',
    );
  return notes;
};

export default function BreedDetails({ breed }: { breed: Breed }) {
  return (
    <Stack
      spacing={2.5}
      sx={{ pt: 2.5, mt: 2, borderTop: 1, borderColor: 'divider' }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          columnGap: 4,
          rowGap: 1.5,
        }}
      >
        {TRAITS.map(({ label, value }) => (
          <Box key={label}>
            <Stack
              direction="row"
              sx={{ justifyContent: 'space-between', mb: 0.5 }}
            >
              <Typography variant="body2">{label}</Typography>
              <Typography variant="body2" color="text.secondary">
                {value(breed)}/5
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(value(breed) / 5) * 100}
              aria-label={label}
              sx={{ height: 6, borderRadius: 3 }}
            />
          </Box>
        ))}
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
          טוב לדעת
        </Typography>
        <Box component="ul" sx={{ m: 0, paddingInlineStart: 2.5 }}>
          {buildNotes(breed).map((note) => (
            <Typography key={note} component="li" variant="body2">
              {note}
            </Typography>
          ))}
        </Box>
      </Box>
    </Stack>
  );
}
